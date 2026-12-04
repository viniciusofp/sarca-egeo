import { motion } from 'motion/react';

type Props = { n: string; title: string; text: string };

export default function Scene({ n, title, text }: Props) {
  return (
    <section className="grid min-h-screen content-center gap-6 px-8 md:px-24">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        className="text-accent"
      >
        {n}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="text-6xl font-bold md:text-8xl"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.9 }}
        className="max-w-2xl text-xl opacity-80"
      >
        {text}
      </motion.p>
    </section>
  );
}
