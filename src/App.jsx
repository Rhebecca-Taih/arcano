import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as P from './progresso.js';
import * as N from './nuvem.js';
import { LICOES, ORDEM, TRILHA } from './conteudo/trilha.js';
import Licao from './telas/Licao.jsx';
import { ContextoPonte, enviarProgresso, ponteLigada } from './professor.js';
import { montarResumo } from './resumo.js';
import { Dicas, Inicio, Progresso, Treino, Trilha } from './telas/Telas.jsx';
import { Checkup } from './telas/Carreira.jsx';
import { novasConquistas, registrarCheckup } from './carreira.js';

const ABAS = [['inicio', '✦', 'Início'], ['trilha', '☾', 'Trilha'], ['treino', '⌨', 'Treino'], ['dicas', '✎', 'Dicas'], ['progresso', '✧', 'Progresso']];
const TITULOS = { inicio: ['Arcano', '⋆˚✮ lógica · python · c#'], trilha: ['Trilha', 'do básico ao avançado'], treino: ['Treino', 'escreva e rode à vontade'], dicas: ['Dicas', 'erros, símbolos e atalhos'], progresso: ['Progresso', 'seu, para levar para onde quiser'] };

function BarraAcao({ children }) {
  return createPortal(<div className="barra-acao"><div className="w g">{children}</div></div>, document.body);
}

export default function App() {
  const [p, setP] = useState(() => P.ler(localStorage));
  const [hoje, setHoje] = useState(() => P.diaDe(new Date()));
  const [aba, setAba] = useState('inicio');
  const [sessao, setSessao] = useState(null);
  const [parte, setParte] = useState('logica');
  const [linguagemTreino, setLinguagemTreino] = useState('python');
  const [desafio, setDesafio] = useState(null);
  const [secaoDicas, setSecaoDicas] = useState('erros');
  const [erroRealce, setErroRealce] = useState(null);
  const [aviso, setAviso] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [nuvem, setNuvem] = useState({ estado: N.cliente ? 'desligada' : 'indisponivel' });
  const [ponte, setPonte] = useState(false);
  const atual = useRef(p);
  atual.current = p;
  const atualizar = (fn) => setP((x) => ({ ...fn(x), atualizadoEm: Date.now() }));

  const sincronizar = useCallback(async () => {
    if (!N.cliente || !(await N.usuarioAtual())) return;
    setNuvem({ estado: 'sincronizando' });
    try {
      const remoto = await N.baixar();
      const combinado = remoto ? P.mesclar(atual.current, remoto) : atual.current;
      setP(combinado);
      await N.enviar(combinado);
      setNuvem({ estado: 'ok', quando: new Date() });
    } catch (e) {
      setNuvem({ estado: 'falha', mensagem: N.explicarFalha(e.message) });
    }
  }, []);

  useEffect(() => {
    N.usuarioAtual().then(setUsuario);
    const parar = N.aoMudarLogin(setUsuario);
    const voltouInternet = () => sincronizar();
    window.addEventListener('online', voltouInternet);
    return () => { parar(); window.removeEventListener('online', voltouInternet); };
  }, [sincronizar]);
  useEffect(() => {
    const conferir = () => ponteLigada().then(setPonte);
    conferir();
    window.addEventListener('focus', conferir);
    return () => window.removeEventListener('focus', conferir);
  }, []);
  useEffect(() => { if (usuario) sincronizar(); else setNuvem({ estado: N.cliente ? 'desligada' : 'indisponivel' }); }, [usuario, sincronizar]);
  useEffect(() => {
    if (!usuario || !p.atualizadoEm) return;
    const t = setTimeout(async () => {
      try { await N.enviar(atual.current); setNuvem({ estado: 'ok', quando: new Date() }); }
      catch (e) { setNuvem({ estado: 'falha', mensagem: N.explicarFalha(e.message) }); }
    }, 2500);
    return () => clearTimeout(t);
  }, [p.atualizadoEm, usuario]);
  // Progresso no Oráculo: com a ponte ligada (só no PC), cada mudança vira a nota arcano-progresso.md.
  useEffect(() => {
    if (!ponte || !p.atualizadoEm) return;
    const t = setTimeout(() => enviarProgresso(montarResumo(atual.current, P.diaDe(new Date()), { TRILHA, LICOES, ORDEM })), 2500);
    return () => clearTimeout(t);
  }, [p.atualizadoEm, ponte]);

  useEffect(() => { P.gravar(localStorage, p); }, [p]);
  useEffect(() => {
    const { novas } = novasConquistas(p, hoje);
    if (!novas.length) return;
    setP((x) => ({ ...novasConquistas(x, hoje).p, atualizadoEm: Date.now() }));
    setAviso('Conquista: ' + novas.map((c) => c.icone + ' ' + c.nome).join(' · '));
  }, [p, hoje]);
  useEffect(() => {
    const atualizarDia = () => { if (document.visibilityState === 'visible') setHoje(P.diaDe(new Date())); };
    document.addEventListener('visibilitychange', atualizarDia);
    return () => document.removeEventListener('visibilitychange', atualizarDia);
  }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [aba, sessao]);
  useEffect(() => { if (!aviso) return; const t = setTimeout(() => setAviso(null), 2400); return () => clearTimeout(t); }, [aviso]);

  const ir = (destino) => { setSessao(null); setAba(destino); };
  const abrirLicao = (licaoId) => setSessao({ modo: 'licao', licaoId });
  const abrirRevisao = () => {
    const itens = P.paraRevisar(p, hoje).map((c) => { const [licaoId, i] = c.split(':'); return { licaoId, indice: +i }; }).filter(({ licaoId, indice }) => LICOES[licaoId]?.exercicios[indice]);
    if (itens.length) setSessao({ modo: 'revisao', itens });
  };
  const verErro = useCallback((id) => { setErroRealce(id); setSecaoDicas('erros'); ir('dicas'); }, []);

  function importar(texto) {
    const novo = P.importar(texto);
    if (!novo) { setAviso('Arquivo não reconhecido'); return; }
    if (!window.confirm('Trocar o progresso deste aparelho pelo do arquivo?')) return;
    setP({ ...novo, atualizadoEm: Date.now() });
    setAviso('Progresso importado ⋆˚✮');
  }

  function exportar() {
    const blob = new Blob([P.exportar(p, new Date())], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `arcano-progresso-${hoje}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  const [titulo, sub] = sessao ? (sessao.modo === 'checkup' ? ['Check-up técnico', 'raio-x do que você já sabe'] : [sessao.modo === 'revisao' ? 'Revisão' : LICOES[sessao.licaoId].titulo, sessao.modo === 'revisao' ? `${sessao.itens.length} para fixar` : `${LICOES[sessao.licaoId].nomeParte} · ${LICOES[sessao.licaoId].nivel}`]) : TITULOS[aba];

  return (
    <ContextoPonte.Provider value={ponte}>
      <header className="topo g">
        <div className="w">
          {sessao && <button className="voltar" onClick={() => setSessao(null)} aria-label="Voltar">←</button>}
          <div className="marca"><span>{titulo}</span>{sub && <small>{sub}</small>}</div>
          <div className="chama" title="Dias seguidos estudando">🔥 {p.sequencia}</div>
        </div>
      </header>
      <main className="g">
        <div className="w">
          {sessao?.modo === 'checkup' ? (
            <Checkup aoSair={() => setSessao(null)} aoTerminar={(respostas) => { atualizar((x) => ({ ...P.marcarDia(x, hoje), carreira: registrarCheckup(x.carreira, respostas, hoje) })); setSessao(null); setAba('inicio'); setAviso('Mapa de níveis atualizado ◈'); }} />
          ) : sessao ? (
            <Licao key={JSON.stringify(sessao)} {...sessao} BarraAcao={BarraAcao} aoVerErro={verErro} aoSair={() => setSessao(null)}
              aoResponder={(chave, acertou) => atualizar((x) => P.registrarResposta(x, chave, acertou, hoje))}
              aoConcluir={(id, nota) => atualizar((x) => P.concluirLicao(x, id, nota, hoje))} />
          ) : aba === 'inicio' ? (
            <Inicio p={p} hoje={hoje} abrirLicao={abrirLicao} abrirRevisao={abrirRevisao} abrirCheckup={() => setSessao({ modo: 'checkup' })} abrirDesafio={(d) => {
              setDesafio(d);
              setLinguagemTreino(d.linguagem);
              atualizar((x) => (x.treino[d.linguagem].startsWith(d.inicial) && d.inicial ? x : { ...x, treino: { ...x.treino, [d.linguagem]: d.inicial || x.treino[d.linguagem] } }));
              ir('treino');
            }} />
          ) : aba === 'trilha' ? (
            <Trilha p={p} parte={parte} setParte={setParte} abrirLicao={abrirLicao} />
          ) : aba === 'treino' ? (
            <Treino p={p} linguagem={linguagemTreino} setLinguagem={setLinguagemTreino} desafio={desafio} aoVerErro={verErro}
              salvarTreino={(l, v) => atualizar((x) => ({ ...x, treino: { ...x.treino, [l]: v } }))} />
          ) : aba === 'dicas' ? (
            <Dicas key={erroRealce || 'dicas'} secao={secaoDicas} setSecao={setSecaoDicas} erroRealce={erroRealce} />
          ) : (
            <Progresso p={p} hoje={hoje} aoExportar={exportar} aoImportar={importar} usuario={usuario} nuvem={nuvem} aoSincronizar={sincronizar} />
          )}
        </div>
      </main>
      {!sessao && (
        <nav className="abas" aria-label="Navegação">
          <div className="w g">
            {ABAS.map(([id, icone, nome]) => (
              <button key={id} className={`aba ${id === aba ? 'on' : ''}`} aria-current={id === aba ? 'page' : undefined} onClick={() => { if (id !== 'dicas') setErroRealce(null); ir(id); }}>
                <span aria-hidden>{icone}</span><span>{nome}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
      {aviso && <div className="aviso" role="status">{aviso}</div>}
    </ContextoPonte.Provider>
  );
}
