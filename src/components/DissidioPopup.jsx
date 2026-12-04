import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

// Pop-up do Dissídio/Convenção Coletiva 2026/2027.
// Abre uma vez por visita (sessionStorage) e leva para a página do dissídio.
const DESTINO = 'https://secdissidio.site';
const CHAVE = 'popupDissidio2026';

const DissidioPopup = () => {
  const [aberto, setAberto] = useState(false);
  const reduz = useReducedMotion();
  const botaoRef = useRef(null);

  useEffect(() => {
    let jaViu = false;
    try { jaViu = sessionStorage.getItem(CHAVE) === '1'; } catch { /* navegação privada */ }
    if (jaViu) return undefined;
    const t = setTimeout(() => setAberto(true), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!aberto) return undefined;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      try { sessionStorage.setItem(CHAVE, '1'); } catch { /* ignora */ }
      setAberto(false);
    };
    window.addEventListener('keydown', onKey);
    const foco = setTimeout(() => botaoRef.current?.focus(), 350);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener('keydown', onKey);
      clearTimeout(foco);
    };
  }, [aberto]);

  const marcar = () => { try { sessionStorage.setItem(CHAVE, '1'); } catch { /* ignora */ } };
  const fechar = () => { marcar(); setAberto(false); };
  const irParaPagina = () => {
    marcar();
    setAberto(false);
    window.open(DESTINO, '_blank', 'noopener,noreferrer');
  };

  return createPortal(
    <AnimatePresence>
      {aberto && (
        <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-3 sm:p-6">
          <motion.div
            className="absolute inset-0 bg-navy-deep/75 backdrop-blur-sm"
            onClick={fechar}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dissidio-popup-titulo"
            className="relative w-full max-w-[880px] overflow-hidden rounded-3xl bg-white shadow-2xl cursor-pointer"
            onClick={irParaPagina}
            initial={reduz ? { opacity: 0 } : { opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduz ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          >
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); fechar(); }}
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30 sm:bg-navy/10 sm:text-navy sm:hover:bg-navy/20"
              aria-label="Fechar"
            >
              <X size={20} strokeWidth={2.5} />
            </button>

            <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
              {/* Painel da foto */}
              <div className="relative h-[230px] overflow-hidden bg-gradient-to-br from-primary via-navy to-navy-deep sm:h-auto sm:min-h-[460px]">
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-2 border-white/10 border-t-accent/60" />
                <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full border-2 border-white/10 border-r-accent/40" />
                <div className="pointer-events-none absolute -bottom-20 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-accent/25 blur-3xl" />
                <motion.img
                  src="/images/dissidio/ademar-popup.png"
                  alt="Ademar Gonçalves Ferreira, presidente do SECABC"
                  className="absolute bottom-[-53%] left-1/2 h-[150%] w-auto max-w-none drop-shadow-2xl sm:bottom-[-30%] sm:h-[125%]"
                  style={{ x: '-50%' }}
                  initial={reduz ? false : { y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
                />
                <div className="absolute bottom-3 left-3 rounded-xl bg-white/95 px-3 py-2 shadow-lg sm:bottom-5 sm:left-5">
                  <p className="font-heading text-xs font-extrabold text-navy-deep sm:text-sm">Ademar Gonçalves Ferreira</p>
                  <p className="text-[11px] text-brand-ui sm:text-xs">Presidente do SECABC</p>
                </div>
              </div>

              {/* Conteúdo */}
              <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
                <motion.p
                  className="flex items-center gap-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.12em] text-primary sm:text-xs"
                  initial={reduz ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="h-[3px] w-6 rounded bg-accent" />
                  Dissídio / Convenção Coletiva 2026/2027
                </motion.p>
                <motion.h2
                  id="dissidio-popup-titulo"
                  className="font-heading text-4xl font-black leading-[1.02] tracking-tight text-navy-deep sm:text-5xl"
                  initial={reduz ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.38 }}
                >
                  Saiu o <span className="text-accent">reajuste!</span>
                </motion.h2>
                <motion.p
                  className="text-base leading-relaxed text-brand-text/80 sm:text-lg"
                  initial={reduz ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.46 }}
                >
                  Veja tudo o que o comerciário do ABC conquistou em 2026, confira se a convenção do seu segmento já saiu e calcule o seu novo salário.
                </motion.p>
                <motion.ul
                  className="flex flex-wrap gap-2"
                  initial={reduz ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.54 }}
                >
                  {['Fim da escala 6x1', 'Sede própria em São Caetano', 'Espaço da Beleza em Mauá'].map((t) => (
                    <li key={t} className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-navy sm:text-[13px]">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {t}
                    </li>
                  ))}
                </motion.ul>
                <motion.div
                  className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4"
                  initial={reduz ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.62 }}
                >
                  <a
                    ref={botaoRef}
                    href={DESTINO}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => { e.stopPropagation(); marcar(); setAberto(false); }}
                    className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-4 font-heading text-base font-extrabold text-navy-deep shadow-lg shadow-accent/40 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/40"
                  >
                    <span className="relative z-10">Confira o seu reajuste</span>
                    <ArrowRight className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    {!reduz && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-white/40"
                        animate={{ x: ['0%', '400%'] }}
                        transition={{ delay: 1.2, duration: 1.1, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }}
                      />
                    )}
                  </a>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); fechar(); }}
                    className="rounded-full px-4 py-3 text-sm font-semibold text-brand-ui transition hover:text-primary"
                  >
                    Agora não
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default DissidioPopup;
