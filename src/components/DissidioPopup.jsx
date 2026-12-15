import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

// Pop-up do Dissídio/Convenção Coletiva 2026/2027.
// Abre uma vez por visita (sessionStorage) e leva para a página do dissídio.
// Celular: cartão compacto com retrato no topo, sempre cabe na tela (altura máxima = viewport).
// Desktop (sm+): duas colunas, foto de meio corpo à esquerda.
const DESTINO = 'https://dissidio.secabc.online';
const CHAVE = 'popupDissidio2026';
const CONQUISTAS = ['Fim da escala 6x1', 'Sede própria em São Caetano', 'Espaço da Beleza em Mauá'];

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
    const foco = setTimeout(() => botaoRef.current?.focus({ preventScroll: true }), 350);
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

  const entra = (delay) => (reduz
    ? {}
    : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay } });

  return createPortal(
    <AnimatePresence>
      {aberto && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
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
            className="relative w-full max-w-[360px] max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-3xl bg-white shadow-2xl cursor-pointer sm:max-w-[880px] sm:overflow-hidden"
            onClick={irParaPagina}
            initial={reduz ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduz ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          >
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); fechar(); }}
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:h-10 sm:w-10 sm:bg-navy/10 sm:text-navy sm:hover:bg-navy/20"
              aria-label="Fechar"
            >
              <X size={18} strokeWidth={2.5} />
            </button>

            <div className="sm:grid sm:grid-cols-[0.9fr_1.1fr]">
              {/* CELULAR: faixa azul com retrato redondo */}
              <div className="relative overflow-hidden bg-gradient-to-br from-primary via-navy to-navy-deep px-5 pb-5 pt-6 sm:hidden">
                <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border-2 border-white/10 border-t-accent/60" />
                <div className="pointer-events-none absolute -bottom-24 -left-10 h-44 w-44 rounded-full border-2 border-white/10" />
                <div className="relative flex items-center gap-4 pr-8">
                  <motion.div
                    className="h-[84px] w-[84px] flex-none overflow-hidden rounded-full bg-gradient-to-b from-primary to-navy ring-4 ring-accent/80 shadow-xl"
                    initial={reduz ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 220, damping: 16 }}
                  >
                    <img
                      src="/images/dissidio/ademar-rosto.png"
                      alt="Ademar Gonçalves Ferreira, presidente do SECABC"
                      className="h-full w-full object-cover object-top pt-1"
                      width="360"
                      height="360"
                    />
                  </motion.div>
                  <div className="min-w-0">
                    <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.12em] text-accent">
                      Dissídio / Convenção 2026/2027
                    </p>
                    <p className="mt-1 font-heading text-sm font-extrabold leading-tight text-white">Ademar Gonçalves Ferreira</p>
                    <p className="text-xs text-white/75">Presidente do SECABC</p>
                  </div>
                </div>
              </div>

              {/* DESKTOP: painel com foto de meio corpo */}
              <div className="relative hidden min-h-[460px] overflow-hidden bg-gradient-to-br from-primary via-navy to-navy-deep sm:block">
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-2 border-white/10 border-t-accent/60" />
                <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full border-2 border-white/10 border-r-accent/40" />
                <div className="pointer-events-none absolute -bottom-20 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-accent/25 blur-3xl" />
                <motion.img
                  src="/images/dissidio/ademar-meio-corpo.png"
                  alt="Ademar Gonçalves Ferreira, presidente do SECABC"
                  className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-full object-contain object-bottom drop-shadow-2xl"
                  initial={reduz ? false : { y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
                />
                <div className="absolute bottom-5 left-5 rounded-xl bg-white/95 px-3 py-2 shadow-lg">
                  <p className="font-heading text-sm font-extrabold text-navy-deep">Ademar Gonçalves Ferreira</p>
                  <p className="text-xs text-brand-ui">Presidente do SECABC</p>
                </div>
              </div>

              {/* Conteúdo */}
              <div className="flex flex-col gap-3 p-5 sm:justify-center sm:gap-4 sm:p-10">
                <motion.p
                  className="hidden items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-primary sm:flex"
                  {...entra(0.3)}
                >
                  <span className="h-[3px] w-6 rounded bg-accent" />
                  Dissídio / Convenção Coletiva 2026/2027
                </motion.p>
                <motion.h2
                  id="dissidio-popup-titulo"
                  className="font-heading text-[34px] font-black leading-[1.02] tracking-tight text-navy-deep sm:text-5xl"
                  {...entra(0.36)}
                >
                  Saiu o <span className="text-accent">reajuste!</span>
                </motion.h2>
                <motion.p
                  className="text-[15px] leading-relaxed text-brand-text/80 sm:text-lg"
                  {...entra(0.44)}
                >
                  Confira se a convenção do seu segmento já saiu e calcule o seu novo salário.
                  <span className="hidden sm:inline"> Veja também tudo o que o comerciário do ABC conquistou em 2026.</span>
                </motion.p>
                <motion.ul className="hidden flex-wrap gap-2 sm:flex" {...entra(0.52)}>
                  {CONQUISTAS.map((t) => (
                    <li key={t} className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[13px] font-semibold text-navy">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {t}
                    </li>
                  ))}
                </motion.ul>
                <motion.div
                  className="mt-1 flex flex-col gap-1 sm:mt-2 sm:flex-row sm:items-center sm:gap-4"
                  {...entra(0.6)}
                >
                  <a
                    ref={botaoRef}
                    href={DESTINO}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => { e.stopPropagation(); marcar(); setAberto(false); }}
                    className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3.5 font-heading text-base font-extrabold text-navy-deep shadow-lg shadow-accent/40 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 sm:px-7 sm:py-4"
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
                    className="rounded-full px-4 py-2.5 text-sm font-semibold text-brand-ui transition hover:text-primary"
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
