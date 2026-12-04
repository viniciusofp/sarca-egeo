import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const BASE = import.meta.env.BASE_URL;
const ease = [0.16, 1, 0.3, 1] as const;

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease, delay }
});

const moves = ['Zoom in', 'Chicote', 'Slow'];

function WideVideo({
  src,
  poster,
  label
}: {
  src: string;
  poster?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  // zoom lento enquanto a moldura atravessa a tela
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.04, 1]);

  return (
    <div ref={ref}>
      <motion.div
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.3, ease }}
        className="overflow-hidden rounded-xl bg-black md:rounded-3xl"
      >
        <motion.video
          src={`${BASE}web/${src}`}
          //   poster={poster ? `${BASE}web/${src}` : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          style={{ scale }}
          className="aspect-[1800/340] w-full object-cover"
        />
      </motion.div>
    </div>
  );
}

export default function Scene8() {
  return (
    <section className="relative overflow-hidden bg-ink px-[6vw] py-[14vh] text-paper">
      {/* Vídeo 1 */}
      <WideVideo src="08-01.mp4" label="Vídeo 01" />
      {/* Título + texto */}
      <div className="grid gap-10 md:grid-cols-12 md:gap-x-10 items-center">
        <div className="md:col-span-7 grid gap-16">
          <motion.p
            {...fade()}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-paper"
          >
            Direção de Arte
          </motion.p>
          <motion.h2
            {...fade(0.1)}
            className="font-display text-5xl font-extrabold uppercase leading-none tracking-tight text-sun"
          >
            Movimento de câmera
          </motion.h2>
        </div>

        <div className="space-y-6 text-sm font-light leading-relaxed text-paper/80 md:col-span-5  md:text-sm py-12">
          <motion.p {...fade(0.2)} className="text-pretty">
            Aqui é onde construímos uma{' '}
            <strong className="font-bold text-paper">
              estética proprietária para a EGEO
            </strong>{' '}
            que ao mesmo tempo já faz parte da conversa nativa do digital.
            Movimentos de zoom in, chicote, e um leve slow enquanto o
            influenciador dá a primeira mordida no sorvete se tornam um padrão
            divertido e chamativo para o papo que estamos construindo.
          </motion.p>
          <motion.p {...fade(0.35)} className="text-pretty">
            Além de dar match com o momento “inusitado”, esses recursos
            distribuídos nos dois universos do roteiro podem criar ainda mais
            estética criativa para a entrega.
          </motion.p>
        </div>
      </div>
      {/* Vídeo 2 */}
      <WideVideo src="08-02.mp4" label="Vídeo 02" />
    </section>
  );
}
