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
  { src: 'web/14-1.png', alt: 'Detalhe céu azul 1' },
  { src: 'web/14-2.png', alt: 'Detalhe céu azul 2' },
  { src: 'web/14-3.png', alt: 'Detalhe céu azul 3' },
  { src: 'web/14-4.png', alt: 'Detalhe céu azul 4' },
  { src: 'web/14-5.png', alt: 'Detalhe céu azul 5' }
];

function BlueSkyContent({ progress }: { progress: MotionValue<number> }) {
  const bgY = useTransform(progress, [0, 1], [-25, 25]);
  const stackY = useTransform(progress, [0, 1], [50, -50]);

  return (
    <div className="relative flex min-h-svh w-full items-center justify-start overflow-hidden bg-ink p-[4svw]">
      {/* Card de texto */}
      <div className="absolute right-4 top-4 z-20 w-xs rounded bg-paper p-4 text-ink backdrop-blur-md">
        <p className="font-bold uppercase text-sky">CÉU AZUL</p>
        <p className="mt-1 text-xs leading-relaxed">
          Pintura de espaço delimitado na parede do Estúdio na cor azul (pintura
          sólida). Areia no chão aplicada sobre lona de proteção
        </p>
      </div>

      {/* Imagem base de fundo */}
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 1.12 }}
        whileInView={{ opacity: 1, y: 0, scale: 1.05 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.1, ease }}
        className="absolute inset-0 h-full w-full"
      >
        <motion.img
          style={{ y: bgY }}
          src={`${BASE}web/13.png`}
          alt="Cenário Céu Azul"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/25" />
      </motion.div>

      {/* Disposição vertical das 5 imagens sobrepostas */}
      <motion.div
        style={{ y: stackY }}
        className="relative z-10 flex w-[56%] max-w-[180px] flex-col gap-1 py-6 sm:w-[44%]"
      >
        {leftStack.map((item, idx) => (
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

      <div className="absolute bottom-4 left-4 z-20 rounded px-2 py-1 text-xs text-white backdrop-blur-md">
        imagem gerada em IA para fins ilustrativos
      </div>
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
    <section ref={ref} className="relative w-full overflow-hidden bg-ink">
      <BlueSkyContent progress={scrollYProgress} />
    </section>
  );
}
