// Flashcards com repetição espaçada e importação do Anki (flash.js do Career-OS, de CauaHm).
import { useEffect, useRef } from 'react';
import { carregarScript } from '../cos/flashPonte.js';

export default function Flashcards() {
  const ref = useRef(null);
  useEffect(() => {
    let vivo = true;
    carregarScript('/cos/js/flash.js')
      .then(() => { if (vivo && ref.current) window.CareerFlash.open(ref.current); })
      .catch(() => { if (vivo && ref.current) ref.current.innerHTML = '<p class="fc-empty">Não foi possível carregar os flashcards. Confira a conexão e abra a tela de novo.</p>'; });
    return () => { vivo = false; };
  }, []);
  return <div className="flash" id="flashRoot" ref={ref} />;
}
