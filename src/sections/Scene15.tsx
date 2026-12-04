import { useRef } from 'react';
import { motion } from 'motion/react';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Scene15() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      ref={ref}
      className="relative flex min-h-svh w-full items-center justify-center bg-paper px-[6vw] py-[16vh] text-ink"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.95, ease }}
        className="mx-auto flex  flex-col items-center text-center"
      >
        <p className="text-pretty text-base max-w-prose mx-auto leading-relaxed text-sky mb-12">
          Obrigada pela oportunidade de compartilhar um pouco do nosso olhar
          criativo para esse lançamento. Estamos animados com as possibilidades
          desse projeto e com tudo que ainda podemos construir juntos. Queremos
          fazer dessa campanha uma experiência que, além de traduzir o verão em
          imagens, desperte sensações e dê vontade de experimentar.
        </p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease, delay: 0.2 }}
          className="mt-8 font-display text-3xl font-extrabold uppercase tracking-tight  sm:text-4xl md:text-6xl text-sun"
        >
          Que venha o verão!
        </motion.p>
      </motion.div>
    </section>
  );
}
