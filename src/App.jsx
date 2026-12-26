import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as P from './progresso.js';
import * as N from './nuvem.js';
import { LICOES, ORDEM, TRILHA } from './conteudo/trilha.js';
import Licao from './telas/Licao.jsx';
import { ContextoPonte, enviarProgresso, ponteLigada } from './professor.js';
import { montarResumo } from './resumo.js';
import { Dicas, Progresso, Treino } from './telas/Telas.jsx';
import Roteiro from './telas/Roteiro.jsx';
import Flashcards from './telas/Flashcards.jsx';
import { ligarFlash, toast } from './cos/flashPonte.js';
import { Checkup, Conquistas, Constancia, MapaNiveis } from './telas/Carreira.jsx';
import Painel from './telas/Painel.jsx';
import Estudo from './telas/Estudo.jsx';
import Missao from './telas/Missao.jsx';
import { alternar as alternarPomodoro, quandoTerminar, retomarPomodoro } from './cos/pomodoro.js';
import { DESAFIOS } from './conteudo/dicas.js';
import { Cabeca, Dock, Icone, Paleta, Topbar, Vista, fx } from './cos/Casca.jsx';
import { FASES, arteFase, calcularRoteiro } from './cos/roteiro.js';
import { novasConquistas, registrarCheckup } from './carreira.js';

const VISTAS = [['painel', 'home', 'Visão geral', 'Início'], ['missao', 'target', 'Missão do dia', 'Missão'], ['trilha', 'map', 'Trilha', 'Trilha'], ['treino', 'code', 'Treino', 'Treino'], ['dicas', 'book', 'Dicas', 'Dicas'], ['skills', 'hex', 'Skills', 'Skills'], ['flash', 'layers', 'Flashcards', 'Cards'], ['conquistas', 'trophy', 'Conquistas', 'Troféus'], ['progresso', 'cloud', 'Progresso', 'Dados']];

function BarraAcao({ children }) {
  return createPortal(<div className="barra-acao"><div className="w g">{children}</div></div>, document.body);
}

export default function App() {
  const [p, setP] = useState(() => P.ler(localStorage));
  const [hoje, setHoje] = useState(() => P.diaDe(new Date()));
  const [aba, setAba] = useState(() => { const h = location.hash.slice(1); return VISTAS.some(([id]) => id === h) ? h : 'painel'; });
  const [paleta, setPaleta] = useState(false);
  const [faseFoco, setFaseFoco] = useState(null);
  const abrirFaseRef = useRef(null);
  const [sessao, setSessao] = useState(null);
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
    fx()?.celebrate(2);
  }, [p, hoje]);
  useEffect(() => {
    const atualizarDia = () => { if (document.visibilityState === 'visible') setHoje(P.diaDe(new Date())); };
    document.addEventListener('visibilitychange', atualizarDia);
    return () => document.removeEventListener('visibilitychange', atualizarDia);
  }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [aba, sessao]);
  useEffect(() => { document.documentElement.classList.add('booted'); }, []);
  useEffect(() => { if (location.hash.slice(1) !== aba) history.replaceState(null, '', '#' + aba); }, [aba]);
  useEffect(() => { document.body.classList.toggle('em-sessao', !!sessao); }, [sessao]);
  useEffect(() => {
    const abrir = (e) => abrirFaseRef.current?.(e.detail);
    const atalho = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaleta((v) => !v); } };
    window.addEventListener('career:open-phase', abrir);
    window.addEventListener('keydown', atalho);
    return () => { window.removeEventListener('career:open-phase', abrir); window.removeEventListener('keydown', atalho); };
  }, []);
  useEffect(() => {
    quandoTerminar((modo) => {
      fx()?.chime?.();
      if (modo === 'foco') {
        const dia = P.diaDe(new Date());
        const r0 = calcularRoteiro(atual.current);
        const faseId = FASES[ultimaFase.current ?? r0.ativa].id;
        atualizar((x) => P.concluirPomodoro(x, dia, faseId));
        toast('Pomodoro concluído!', 'Faça uma pausa curta: +' + P.XP_POMODORO + ' XP.', { icon: 'coffee', color: '#ffc46b', duration: 4500 });
        fx()?.celebrate?.(1);
      } else toast('Pausa encerrada', 'Bora para o próximo foco?', { icon: 'timer' });
    });
    retomarPomodoro();
    return () => quandoTerminar(null);
  }, []);
  useEffect(() => { if (!aviso) return; toast(aviso, '', { icon: 'sparkle', duration: 2600 }); setAviso(null); }, [aviso]);
  // Flashcards: o flash.js do Career-OS conversa com o Arcano por esta ponte.
  const abaAtual = useRef(aba);
  abaAtual.current = sessao ? null : aba;
  const ponteFlash = useRef(null);
  useEffect(() => {
    ponteFlash.current = ligarFlash({
      lerFlash: () => atual.current.flash,
      salvar: (flash, revisoes) => setP((x) => ({ ...(revisoes ? P.ganharXp(x, revisoes * P.XP_CARTA, P.diaDe(new Date())) : x), flash, atualizadoEm: Date.now() })),
      telaAtual: () => abaAtual.current,
      irParaFlash: () => { setSessao(null); setAba('flash'); },
    });
    return () => ponteFlash.current?.desligar();
  }, []);
  useEffect(() => { ponteFlash.current?.receber(p.flash); }, [p.flash]);

  const ir = (destino) => { setSessao(null); setAba(destino); };
  // Lição e tópico abrem na página de estudo; a prática (exercícios com nota) sai dela e volta para ela.
  const ultimaFase = useRef(null);
  const abrirEstudo = (fase, k) => { ultimaFase.current = fase; setSessao({ modo: 'estudo', fase, k }); };
  const abrirLicao = (licaoId) => {
    const fase = FASES.findIndex((f) => f.itens.some((it) => it.id === licaoId));
    if (fase < 0) { setSessao({ modo: 'licao', licaoId }); return; }
    abrirEstudo(fase, FASES[fase].itens.findIndex((it) => it.id === licaoId));
  };
  const praticar = (licaoId, volta) => setSessao({ modo: 'licao', licaoId, inicio: 2, volta });
  const sairDaSessao = () => setSessao((s) => (s?.volta ? { modo: 'estudo', ...s.volta } : null));
  const abrirRevisao = () => {
    const itens = P.paraRevisar(p, hoje).map((c) => { const [licaoId, i] = c.split(':'); return { licaoId, indice: +i }; }).filter(({ licaoId, indice }) => LICOES[licaoId]?.exercicios[indice]);
    if (itens.length) setSessao({ modo: 'revisao', itens });
  };
  const marcarTopico = (topico, el) => {
    const marcando = !atual.current.estudos?.[topico];
    atualizar((x) => P.alternarEstudo(x, topico, hoje));
    if (marcando && el) { fx()?.burstFrom(el, { count: 14 }); fx()?.floatText(el, '+' + P.XP_TOPICO + ' XP'); }
  };
  const marcarMissao = (qual, el) => {
    const d = atual.current.diario?.[hoje] || {};
    const marcando = typeof qual === 'number' ? !d.t?.[qual] : !d[qual];
    atualizar((x) => P.alternarMissao(x, hoje, qual));
    if (marcando && el) {
      const xp = typeof qual === 'number' ? P.XP_TAREFA_DIA : qual === 'desafio' ? P.XP_DESAFIO_DIA : P.XP_EXTRA_DIA;
      fx()?.burstFrom(el, { count: typeof qual === 'number' ? 10 : 22 }); fx()?.floatText(el, '+' + xp + ' XP');
    }
  };
  const revisarTopico = (topico, el) => { atualizar((x) => P.revisarTopico(x, topico, hoje)); fx()?.burstFrom(el, { count: 10 }); fx()?.floatText(el, '+' + P.XP_REVISAO_TOPICO + ' XP'); };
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

  const r = calcularRoteiro(p);
  const tituloSessao = sessao ? (sessao.modo === 'estudo' ? [FASES[sessao.fase].itens[sessao.k].nome, `Fase ${FASES[sessao.fase].num} · ${FASES[sessao.fase].titulo}`] : sessao.modo === 'checkup' ? ['Check-up técnico', 'raio-x do que você já sabe'] : [sessao.modo === 'revisao' ? 'Revisão' : LICOES[sessao.licaoId].titulo, sessao.modo === 'revisao' ? `${sessao.itens.length} para fixar` : `${LICOES[sessao.licaoId].nomeParte} · ${LICOES[sessao.licaoId].nivel}`]) : null;
  const abrirDesafio = (d) => {
    setDesafio(d);
    setLinguagemTreino(d.linguagem);
    atualizar((x) => (x.treino[d.linguagem].startsWith(d.inicial) && d.inicial ? x : { ...x, treino: { ...x.treino, [d.linguagem]: d.inicial || x.treino[d.linguagem] } }));
    ir('treino');
  };
  const abrirFase = (i) => { setFaseFoco(i); ir('trilha'); };
  abrirFaseRef.current = abrirFase;
  const comandos = [
    ...VISTAS.map(([id, icone, nome]) => ({ nome, icone, dica: 'tela', acao: () => ir(id) })),
    ...FASES.map((f, i) => ({ nome: `Fase ${f.num} · ${f.titulo}`, img: arteFase(f), dica: 'fase', acao: () => abrirFase(i) })),
    ...ORDEM.map((id) => ({ nome: LICOES[id].titulo, icone: 'bookOpen', dica: `${LICOES[id].nomeParte} · ${LICOES[id].nivel}`, acao: () => abrirLicao(id) })),
    ...FASES.flatMap((f, i) => f.itens.map((it, k) => ({ it, k })).filter(({ it }) => it.topico).map(({ it, k }) => ({ nome: it.nome, icone: 'layers', dica: `${f.titulo} · tópico`, acao: () => abrirEstudo(i, k) }))),
    { nome: 'Iniciar ou pausar o Pomodoro', icone: 'timer', dica: 'ação', acao: () => { ir('missao'); alternarPomodoro(); } },
    { nome: 'Fazer o check-up técnico', icone: 'target', dica: 'ação', acao: () => setSessao({ modo: 'checkup' }) },
  ];

  return (
    <ContextoPonte.Provider value={ponte}>
      <div className="app">
        <Topbar r={r} sequencia={p.sequencia} aoIr={ir} aoBuscar={() => setPaleta(true)} sessao={!!sessao} aoVoltar={sairDaSessao} tituloSessao={tituloSessao} />
        <div className="layout">
          <Dock itens={VISTAS} atual={sessao ? null : aba} aoIr={(id) => { if (id !== 'dicas') setErroRealce(null); setFaseFoco(null); ir(id); }} r={r} />
          <main id="main">
            {sessao ? (
              <Vista nome={'sessao-' + JSON.stringify(sessao)} rotulo={tituloSessao[0]}>
                {sessao.modo === 'estudo' ? (
                  <div className="learn">
                    <Estudo p={p} hoje={hoje} fase={r.fases[sessao.fase]} k={sessao.k} aoVerErro={verErro}
                      aoAbrir={(k) => abrirEstudo(sessao.fase, k)}
                      aoPraticar={(id) => praticar(id, { fase: sessao.fase, k: sessao.k })}
                      aoMarcar={marcarTopico}
                      aoRevisar={revisarTopico}
                      aoIr={(destino, fase) => (fase ? abrirFase(r.fases.indexOf(fase)) : ir(destino))}
                      aoDesafio={() => abrirDesafio(P.desafioDoDia(DESAFIOS, hoje))} />
                  </div>
                ) : (
                <div className="tela-arcano sessao">
                  {sessao.modo === 'checkup' ? (
                    <Checkup aoSair={() => setSessao(null)} aoTerminar={(respostas) => { atualizar((x) => ({ ...P.marcarDia(x, hoje), carreira: registrarCheckup(x.carreira, respostas, hoje) })); setSessao(null); setAba('skills'); setAviso('Mapa de níveis atualizado ◈'); }} />
                  ) : (
                    <Licao key={JSON.stringify(sessao)} {...sessao} BarraAcao={BarraAcao} aoVerErro={verErro} aoSair={sairDaSessao}
                      aoResponder={(chave, acertou) => atualizar((x) => P.registrarResposta(x, chave, acertou, hoje))}
                      aoConcluir={(id, nota) => atualizar((x) => P.concluirLicao(x, id, nota, hoje))} />
                  )}
                </div>
                )}
              </Vista>
            ) : (
              <Vista nome={aba} rotulo={VISTAS.find((v) => v[0] === aba)[2]}>
                {aba === 'painel' ? (
                  <Painel p={p} hoje={hoje} r={r} abrirLicao={abrirLicao} abrirRevisao={abrirRevisao} abrirDesafio={abrirDesafio} irPara={ir} abrirFase={abrirFase} />
                ) : aba === 'missao' ? (
                  <Missao p={p} hoje={hoje} r={r} aoMarcar={marcarMissao} aoNota={(texto) => atualizar((x) => P.salvarNota(x, hoje, texto))}
                    abrirEstudo={abrirEstudo} abrirRevisao={abrirRevisao} revisarTopico={revisarTopico} abrirDesafio={abrirDesafio} aoIr={ir} />
                ) : aba === 'trilha' ? (
                  <Roteiro p={p} r={r} foco={faseFoco} abrirLicao={abrirLicao} abrirEstudo={abrirEstudo} alternarEstudo={marcarTopico} />
                ) : aba === 'treino' ? (
                  <>
                    <Cabeca id="h-treino" olho="Laboratório" antes="Escreva e" enfase="rode à vontade." lede="Python e C# rodando de verdade no navegador, sem instalar nada." />
                    <div className="tela-arcano tela-larga tela-treino reveal"><Treino p={p} linguagem={linguagemTreino} setLinguagem={setLinguagemTreino} desafio={desafio} aoVerErro={verErro}
                      salvarTreino={(l, v) => atualizar((x) => ({ ...x, treino: { ...x.treino, [l]: v } }))} /></div>
                  </>
                ) : aba === 'dicas' ? (
                  <>
                    <Cabeca id="h-dicas" olho="Grimório de consulta" antes="Erros, símbolos e" enfase="atalhos." lede="O que cada erro quer dizer, como se lê cada símbolo e os atalhos do editor." />
                    <div className="tela-arcano tela-larga tela-dicas reveal"><Dicas key={erroRealce || 'dicas'} secao={secaoDicas} setSecao={setSecaoDicas} erroRealce={erroRealce} /></div>
                  </>
                ) : aba === 'skills' ? (
                  <>
                    <Cabeca id="h-skills" olho="Mapa de habilidades" antes="Mapa de" enfase="habilidades." lede="O nível de cada área vem do check-up técnico; antes dele, da autoavaliação." />
                    <div className="tela-arcano tela-larga tela-skills reveal"><MapaNiveis p={p} aoCheckup={() => setSessao({ modo: 'checkup' })} /></div>
                  </>
                ) : aba === 'flash' ? (
                  <Flashcards />
                ) : aba === 'conquistas' ? (
                  <>
                    <Cabeca id="h-conquistas" olho="Conquistas" antes="Suas" enfase="conquistas." lede="Marcos desbloqueados por constância e prática." />
                    <div className="tela-arcano tela-larga tela-conquistas reveal"><Conquistas p={p} /><Constancia p={p} hoje={hoje} /></div>
                  </>
                ) : (
                  <>
                    <Cabeca id="h-progresso" olho="Seus dados" antes="Seu progresso," enfase="para levar junto." lede="Sincronização entre aparelhos, cópia de segurança e o resumo para o Oráculo." />
                    <div className="tela-arcano tela-larga tela-progresso reveal"><Progresso p={p} hoje={hoje} aoExportar={exportar} aoImportar={importar} usuario={usuario} nuvem={nuvem} aoSincronizar={sincronizar} /></div>
                  </>
                )}
              </Vista>
            )}
            <footer className="footer">ARCANO · progresso guardado neste navegador e, com login, na nuvem · visual baseado no Career-OS</footer>
          </main>
        </div>
      </div>
      <Paleta aberta={paleta} fechar={() => setPaleta(false)} comandos={comandos} />
    </ContextoPonte.Provider>
  );
}
