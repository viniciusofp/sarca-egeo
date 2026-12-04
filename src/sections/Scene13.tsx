import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue
} from 'motion/react';

const BASE = import.meta.env.BASE_URL;
const ease = [0.16, 1, 0.3, 1] as const;

type OverlayItem = {
  src: string;
  alt: string;
};

const leftStack: OverlayItem[] = [
  { src: 'web/14-1.png', alt: 'Detalhe esquerdo 1' },
  { src: 'web/14-2.png', alt: 'Detalhe esquerdo 2' },
  { src: 'web/14-3.png', alt: 'Detalhe esquerdo 3' },
  { src: 'web/14-4.png', alt: 'Detalhe esquerdo 4' },
  { src: 'web/14-5.png', alt: 'Detalhe esquerdo 5' }
];

const rightStack: OverlayItem[] = [
  { src: 'web/16-1.png', alt: 'Detalhe direito 1' },
  { src: 'web/16-2.png', alt: 'Detalhe direito 2' },
  { src: 'web/16-3.png', alt: 'Detalhe direito 3' },
  { src: 'web/16-4.png', alt: 'Detalhe direito 4' },
  { src: 'web/16-5.png', alt: 'Detalhe direito 5' },
  { src: 'web/16-6.png', alt: 'Detalhe direito 6' },
  { src: 'web/16-7.png', alt: 'Detalhe direito 7' }
];

function SideColumn({
  baseSrc,
  baseAlt,
  overlays,
  progress,
  side,
  text,
  title
}: {
  baseSrc: string;
  baseAlt: string;
  overlays: OverlayItem[];
  progress: MotionValue<number>;
  side: 'left' | 'right';
  text: string;
  title: string;
}) {
  const isLeft = side === 'left';

  // Parallax da imagem de fundo e da pilha vertical sobreposta
  const bgY = useTransform(
    progress,
    [0, 1],
    [isLeft ? -25 : 25, isLeft ? 25 : -25]
  );
  const stackY = useTransform(
    progress,
    [0, 1],
    [isLeft ? 55 : -55, isLeft ? -55 : 55]
  );

  return (
    <div
      className={
        'relative flex h-full min-h-0 w-full p-[4svw] items-center overflow-hidden bg-ink'
      }
      style={{ justifyContent: isLeft ? 'start' : 'end' }}
    >
      {isLeft ? (
        <div className="absolute right-4 top-4 z-2 p-4 bg-paper rounded backdrop-blur-md text-ink w-xs">
          <p className="font-bold uppercase text-sky">{title}</p>
          <p className="text-xs">{text}</p>
          <p className="text-xs text-ink/40"></p>
        </div>
      ) : (
        <div className="absolute left-4 top-4 z-2 p-4 bg-paper rounded backdrop-blur-md text-ink w-xs">
          <p className="font-bold uppercase text-sun">{title}</p>
          <p className="text-xs">{text}</p>
          <p className="text-xs text-ink/40"></p>
        </div>
      )}
      {/* Imagem base de fundo */}
      <motion.div
        initial={{ opacity: 0, y: isLeft ? 36 : -36, scale: 1.12 }}
        whileInView={{ opacity: 1, y: 0, scale: 1.05 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.1, ease, delay: isLeft ? 0 : 0.12 }}
        className="absolute inset-0 h-full w-full"
      >
        <motion.img
          style={{ y: bgY }}
          src={`${BASE}${baseSrc}`}
          alt={baseAlt}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/25" />
      </motion.div>

      {/* Disposição vertical das imagens sobrepostas */}
      <motion.div
        style={{ y: stackY }}
        className="relative z-10 flex w-[56%] max-w-[180px] flex-col gap-1 py-6 sm:w-[44%]  "
      >
        {overlays.map((item, idx) => (
          <motion.div
            key={item.src}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.8,
              ease,
              delay: 0.18 + idx * 0.06
            }}
            whileHover={{ scale: 1.04, zIndex: 20 }}
            className="overflow-hidden rounded"
          >
            <img
              src={`${BASE}${item.src}`}
              alt={item.alt}
              className="aspect-video w-full scale-105 object-cover"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Scene13() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  return (
    <section
      ref={ref}
      className="relative grid h-svh w-full grid-cols-1 overflow-hidden bg-ink md:grid-cols-2"
    >
      <SideColumn
        side="left"
        baseSrc="web/13.png"
        baseAlt="Cena esquerda"
        overlays={leftStack}
        progress={scrollYProgress}
        text="Pintura de espaço delimitado na parede do Estúdio na cor azul (pintura sólida). Areia no chão aplicada sobre lona de proteção"
        title="CÉU AZUL"
      />

      <SideColumn
        side="right"
        baseSrc="web/15.png"
        baseAlt="Cena direita"
        overlays={rightStack}
        progress={scrollYProgress}
        text="Estrutura em trainel com aplicação de material impresso e tensionado, reproduzindo um degradê em tons alaranjados inspirado no pôr do sol. O piso cenográfico será composto por areia de praia aplicada sobre lona de proteção para preservar o piso do estúdio."
        title="PÔR DO SOL"
      />
      <div className="absolute left-4 bottom-4 z-2 text-xs backdrop-blur-md text-white">
        imagem gerada em IA para fins ilustrativos
      </div>
      {/* Linha divisória central no desktop */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.9, ease, delay: 0.25 }}
        className="pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden w-px -translate-x-1/2 origin-center bg-paper/25 md:block"
      />
    </section>
  );
}
