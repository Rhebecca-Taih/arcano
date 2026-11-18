using System.Diagnostics;
using System.Reflection;
using Basic.Reference.Assemblies;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using Microsoft.JSInterop;

namespace ArcanoCSharp;

public record Resultado(bool Compilou, string Saida, string[] Erros, string? Excecao, long MsCompilar, long MsRodar);

public static class Compilador
{
    const long LimitePassos = 5_000_000;

    static readonly CSharpParseOptions Analise = new(LanguageVersion.Latest);
    static readonly CSharpCompilationOptions Opcoes = new(OutputKind.ConsoleApplication, optimizationLevel: OptimizationLevel.Debug, concurrentBuild: false);
    static readonly SyntaxTree Apoio = CSharpSyntaxTree.ParseText($$"""
        global using System;
        global using System.Collections.Generic;
        global using System.Linq;
        global using System.Text;
        global using System.IO;
        global using System.Threading;
        global using System.Threading.Tasks;
        public class TempoEsgotadoException() : System.Exception("Execution timed out: the code repeated too many times (infinite loop?)");
        public static class Entrada
        {
            static string[] linhas = [];
            static int posicao;
            public static void Definir(string texto) { linhas = texto.Length == 0 ? [] : texto.Replace(((char)13).ToString(), "").Split((char)10); posicao = 0; }
            public static string? LerLinha() => posicao < linhas.Length ? linhas[posicao++] : null;
        }
        public static class Guarda
        {
            static long passos;
            public static void Passo() { if (++passos > {{LimitePassos}}) throw new TempoEsgotadoException(); }
        }
        """, Analise);

    [JSInvokable]
    public static async Task<Resultado> Rodar(string codigo, string? entrada)
    {
        var relogio = Stopwatch.StartNew();
        var original = CSharpSyntaxTree.ParseText(codigo, Analise);
        var errosSintaxe = Formatar(original.GetDiagnostics());
        if (errosSintaxe.Length > 0) return new(false, "", errosSintaxe, null, relogio.ElapsedMilliseconds, 0);

        var vigiado = original.WithRootAndOptions(new Guardiao().Visit(original.GetRoot()), Analise);
        var compilacao = CSharpCompilation.Create("Exercicio", [vigiado, Apoio], Net100.References.All, Opcoes);
        using var memoria = new MemoryStream();
        var emissao = compilacao.Emit(memoria);
        var msCompilar = relogio.ElapsedMilliseconds;
        if (!emissao.Success) return new(false, "", Formatar(emissao.Diagnostics), null, msCompilar, 0);

        var montagem = Assembly.Load(memoria.ToArray());
        var saida = new StringWriter();
        var saidaOriginal = Console.Out;
        Console.SetOut(saida);
        montagem.GetType("Entrada")!.GetMethod("Definir")!.Invoke(null, [entrada ?? ""]);
        string? excecao = null;
        try
        {
            var inicio = PontoDeEntrada(montagem.EntryPoint!);
            var retorno = inicio.Invoke(null, inicio.GetParameters().Length == 0 ? null : [Array.Empty<string>()]);
            if (retorno is Task tarefa) await tarefa;
        }
        catch (TargetInvocationException e) when (e.InnerException is not null)
        {
            excecao = $"{e.InnerException.GetType().Name}: {e.InnerException.Message}";
        }
        catch (Exception e)
        {
            excecao = $"{e.GetType().Name}: {e.Message}";
        }
        finally
        {
            Console.SetOut(saidaOriginal);
        }
        return new(true, saida.ToString(), [], excecao, msCompilar, relogio.ElapsedMilliseconds - msCompilar);
    }

    static MethodInfo PontoDeEntrada(MethodInfo inicio)
    {
        if (inicio.Name != "<Main>") return inicio;
        return inicio.DeclaringType!
            .GetMethods(BindingFlags.Static | BindingFlags.Public | BindingFlags.NonPublic)
            .FirstOrDefault(m => m != inicio && typeof(Task).IsAssignableFrom(m.ReturnType) && (m.Name == "<Main>$" || m.Name == "Main"))
            ?? inicio;
    }

    [JSInvokable]
    public static Task<Resultado> Aquecer() => Rodar("Console.Write(\"\");", null);

    static string[] Formatar(IEnumerable<Diagnostic> diagnosticos) => diagnosticos
        .Where(d => d.Severity == DiagnosticSeverity.Error)
        .Select(d => $"line {d.Location.GetLineSpan().StartLinePosition.Line + 1}: error {d.Id}: {d.GetMessage()}")
        .Distinct()
        .Take(5)
        .ToArray();
}

class Guardiao : CSharpSyntaxRewriter
{
    static StatementSyntax Chamada() => SyntaxFactory.ParseStatement("global::Guarda.Passo();");

    static StatementSyntax Envolver(StatementSyntax corpo) => corpo is BlockSyntax bloco
        ? bloco.WithStatements(bloco.Statements.Insert(0, Chamada()))
        : SyntaxFactory.Block(Chamada(), corpo);

    static BlockSyntax? Envolver(BlockSyntax? corpo) => corpo?.WithStatements(corpo.Statements.Insert(0, Chamada()));

    public override SyntaxNode? VisitInvocationExpression(InvocationExpressionSyntax no)
    {
        var v = (InvocationExpressionSyntax)base.VisitInvocationExpression(no)!;
        var nome = v.Expression.ToString().Replace(" ", "");
        return nome is "Console.ReadLine" or "System.Console.ReadLine" or "global::System.Console.ReadLine"
            ? SyntaxFactory.ParseExpression("global::Entrada.LerLinha()").WithTriviaFrom(v)
            : v;
    }

    public override SyntaxNode? VisitWhileStatement(WhileStatementSyntax no)
    {
        var v = (WhileStatementSyntax)base.VisitWhileStatement(no)!;
        return v.WithStatement(Envolver(v.Statement));
    }

    public override SyntaxNode? VisitDoStatement(DoStatementSyntax no)
    {
        var v = (DoStatementSyntax)base.VisitDoStatement(no)!;
        return v.WithStatement(Envolver(v.Statement));
    }

    public override SyntaxNode? VisitForStatement(ForStatementSyntax no)
    {
        var v = (ForStatementSyntax)base.VisitForStatement(no)!;
        return v.WithStatement(Envolver(v.Statement));
    }

    public override SyntaxNode? VisitForEachStatement(ForEachStatementSyntax no)
    {
        var v = (ForEachStatementSyntax)base.VisitForEachStatement(no)!;
        return v.WithStatement(Envolver(v.Statement));
    }

    public override SyntaxNode? VisitMethodDeclaration(MethodDeclarationSyntax no)
    {
        var v = (MethodDeclarationSyntax)base.VisitMethodDeclaration(no)!;
        return v.Body is null ? v : v.WithBody(Envolver(v.Body));
    }

    public override SyntaxNode? VisitLocalFunctionStatement(LocalFunctionStatementSyntax no)
    {
        var v = (LocalFunctionStatementSyntax)base.VisitLocalFunctionStatement(no)!;
        return v.Body is null ? v : v.WithBody(Envolver(v.Body));
    }
}
