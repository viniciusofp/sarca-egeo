import { motion } from 'motion/react';

const BASE = import.meta.env.BASE_URL;
const ease = [0.16, 1, 0.3, 1] as const;

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease, delay }
});

const pillars = [
  'Solaridade da praia',
  'O pop das cores saturadas do estúdio',
  'Look e cor do filme'
];

export default function Scene5() {
  return (
    <section className="relative bg-sun px-[6vw] py-[14vh] text-ink">
      <div className="grid items-start gap-12 md:grid-cols-12 md:gap-x-12">
        {/* Texto */}
        <div className="md:col-span-5">
          <motion.p
            {...fade()}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-sky"
          >
            Fotografia e luz
          </motion.p>

          <motion.h2
            {...fade(0.1)}
            className="mt-8 font-display text-8xl uppercase text-orange-600 font-extrabold leading-[0.95]"
          >
            Flash, cor e calor.
          </motion.h2>

          <motion.div
            {...fade(0.2)}
            className="mt-10 space-y-6 text-lg leading-relaxed text-ink "
          >
            <p className="text-pretty">
              Aqui seguimos bem a ideia do briefing, uma fotografia que traz:
            </p>

            <ul className="border-t border-verde/30">
              {pillars.map((p) => (
                <li
                  key={p}
                  className="border-b border-verde/30 py-3 font-black text-2xl text-balance uppercase text-display text-orange-600"
                >
                  {p}
                </li>
              ))}
            </ul>

            <p className="text-pretty">
              E além da estética de elementos físicos, os movimentos de câmera
              bonitos, mas que conversam com o scroll das redes.
            </p>
          </motion.div>
        </div>

        {/* Foto em destaque */}
        <motion.div
          {...fade(0.15)}
          className="md:col-span-7 md:sticky md:top-[8vh]"
        >
          <img
            src={`${BASE}web/03.webp`}
            alt="Fotografia de referência: cor saturada, flash e luz de praia"
            className="h-[70vh] w-full rounded-[2rem] object-cover md:h-[84vh] md:rounded-[2.5rem]"
          />
        </motion.div>
      </div>
    </section>
  );
}
