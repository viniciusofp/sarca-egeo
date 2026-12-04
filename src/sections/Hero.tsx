import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const BASE = import.meta.env.BASE_URL; // funciona no GitHub Pages em subpasta
const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  // parallax: a imagem desce e dá zoom devagar, o texto sobe e some
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [0, 1].reverse());

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-140 overflow-hidden bg-sky"
    >
      {/* Imagem: entrada com zoom-out + parallax no scroll */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
      >
        <motion.img
          src={`${BASE}web/01-cover.webp`}
          alt="Mulher saboreando um picolé laranja diante de um ventilador"
          style={{ y: imgY, scale: imgScale }}
          className="h-full w-full object-cover object-[62%_center]"
        />
      </motion.div>

      {/* Leve degradê para garantir leitura do texto */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/25 via-transparent to-black/30" />

      {/* Conteúdo */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 flex h-full flex-col justify-between px-[6.5vw] pb-[7vh] pt-[8vh]"
      >
        <div className="">
          <img src={`${BASE}web/egeo_branco.png`} alt="" className="w-68" />

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, ease, delay: 1 }}
              className="mt-1 text-2xl font-bold uppercase tracking-wide text-sun bg-sky w-fit p-1 leading-none font-display"
            >
              Novo lançamento
            </motion.p>
          </div>
        </div>

        <motion.img
          src={`${BASE}web/sarca_branco.png`}
          alt="Sarça"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.5 }}
          className="h-6 w-auto self-start md:h-8"
        />
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-[7vh] right-[6.5vw] z-10 hidden flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-white md:flex"
      >
        <span style={{ writingMode: 'vertical-rl' }}>Role</span>
        <motion.span
          className="block h-12 w-px origin-top bg-white"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
