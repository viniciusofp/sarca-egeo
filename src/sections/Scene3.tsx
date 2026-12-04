import { motion } from 'motion/react';

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 1, ease, delay }
});

const stats = [
  { value: '2', label: 'Unidades de câmera' },
  { value: '2', label: 'Cenários' },
  { value: '6', label: 'Personagens' },
  { value: '12+Still', label: 'Reels + foto still' }
];

export default function Scene3() {
  return (
    <section className="relative overflow-hidden bg-sun/80 px-[6vw] py-[14vh] text-ink">
      {/* Linha superior que se desenha + rótulo */}
      <div className="mb-[8vh]">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
          className="h-px origin-left bg-ink"
        />
        <motion.p
          {...fadeUp(0.2)}
          className="mt-4 flex justify-between text-xs font-semibold uppercase tracking-[0.3em] text-ink"
        >
          <span>03</span>
          <span>Produção</span>
        </motion.p>
      </div>

      {/* Título + texto */}
      <div className="grid gap-10 md:grid-cols-12 md:gap-6 items-center">
        <h2
          aria-label="Shooting Strategy"
          className="text-[clamp(3rem,8vw,8.5rem)] font-display font-extrabold uppercase leading-[0.92] tracking-tight md:col-span-7"
        >
          Shooting Strategy
        </h2>

        <div className="space-y-6 text-base leading-relaxed text-ink/80 md:col-span-5">
          <motion.p {...fadeUp(0.2)} className="text-pretty">
            Para a filmagem do projeto e entrega dos{' '}
            <strong className="font-bold text-ink">
              12 reels + foto still
            </strong>{' '}
            com qualidade, acreditamos que será necessário a realização de{' '}
            <strong className="font-bold text-ink">
              duas unidades de câmera
            </strong>
            , com dois cenários diferentes: <strong>1 céu azulado</strong> +{' '}
            <strong>1 céu pôr do sol</strong>.
          </motion.p>
          <motion.p {...fadeUp(0.35)} className="text-pretty">
            Assim, conseguimos dividir os seis personagens em dois sets
            simultâneos e garantir a captação e aprovação das imagens em
            realtime. A foto será colocada na segunda unidade e irá revezar com
            o vídeo.
          </motion.p>{' '}
          {/* Duas unidades */}
          <div className="mt-[10vh] grid gap-6 md:grid-cols-2">
            {/* Unidade 1: céu azulado */}
            <motion.article {...fadeUp(0)} className="group">
              <div className="relative aspect-video overflow-hidden rounded-sm bg-gradient-to-b from-[#0b4fc4] via-[#3f86e8] to-[#cfe3ff]">
                <motion.div
                  className="absolute left-[12%] top-[22%] h-24 w-56 rounded-full bg-white/40 blur-2xl"
                  animate={{ x: [0, 40, 0] }}
                  transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
                <motion.div
                  className="absolute right-[10%] top-[40%] h-16 w-40 rounded-full bg-white/30 blur-2xl"
                  animate={{ x: [0, -30, 0] }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#e8b56a]/80 to-transparent" />
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em]">
                    Céu azulado
                  </p>
                </div>
                <span className="text-xs text-ink/60 uppercase tracking-wider font-light">
                  Set A
                </span>
              </div>
            </motion.article>

            {/* Unidade 2: pôr do sol */}
            <motion.article {...fadeUp(0.15)} className="group">
              <div className="relative aspect-video overflow-hidden rounded-sm bg-gradient-to-b from-sun via-[#ff7a45] to-[#ffd08a]">
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#8a4a2a]/80 to-transparent" />
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em]">
                    Pôr do sol
                  </p>
                </div>
                <span className="text-xs text-ink/60 uppercase tracking-wider font-light">
                  Set B
                </span>
              </div>
            </motion.article>
          </div>
        </div>
      </div>

      {/* Números-chave */}
      <div className="mt-[12vh] grid grid-cols-2 border-t border-ink/20 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            {...fadeUp(i * 0.1)}
            className="border-b border-ink/20 py-8 pr-4 md:border-b-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-8"
          >
            <div className="text-4xl font-extrabold leading-none">
              {s.value}
            </div>
            <div className="mt-3 text-xs uppercase tracking-[0.2em]">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
