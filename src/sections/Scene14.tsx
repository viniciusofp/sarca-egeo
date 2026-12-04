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

const rightStack: OverlayItem[] = [
  { src: 'web/16-1.png', alt: 'Detalhe pôr do sol 1' },
  { src: 'web/16-2.png', alt: 'Detalhe pôr do sol 2' },
  { src: 'web/16-3.png', alt: 'Detalhe pôr do sol 3' },
  { src: 'web/16-4.png', alt: 'Detalhe pôr do sol 4' },
  { src: 'web/16-5.png', alt: 'Detalhe pôr do sol 5' },
  { src: 'web/16-6.png', alt: 'Detalhe pôr do sol 6' },
  { src: 'web/16-7.png', alt: 'Detalhe pôr do sol 7' }
];

function SunsetContent({ progress }: { progress: MotionValue<number> }) {
  const bgY = useTransform(progress, [0, 1], [25, -25]);
  const stackY = useTransform(progress, [0, 1], [-55, 55]);

  return (
    <div className="relative flex min-h-svh w-full items-center justify-end overflow-hidden bg-ink p-[4svw]">
      {/* Card de texto */}
      <div className="absolute left-4 top-4 z-20 w-xs rounded bg-paper p-4 text-ink backdrop-blur-md">
        <p className="font-bold uppercase text-sun">PÔR DO SOL</p>
        <p className="mt-1 text-xs leading-relaxed">
          Estrutura em trainel com aplicação de material impresso e tensionado,
          reproduzindo um degradê em tons alaranjados inspirado no pôr do sol. O
          piso cenográfico será composto por areia de praia aplicada sobre lona
          de proteção para preservar o piso do estúdio.
        </p>
      </div>

      {/* Imagem base de fundo */}
      <motion.div
        initial={{ opacity: 0, y: -36, scale: 1.12 }}
        whileInView={{ opacity: 1, y: 0, scale: 1.05 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.1, ease, delay: 0.12 }}
        className="absolute inset-0 h-full w-full"
      >
        <motion.img
          style={{ y: bgY }}
          src={`${BASE}web/15.png`}
          alt="Cenário Pôr do Sol"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/25" />
      </motion.div>

      {/* Disposição vertical das 7 imagens sobrepostas */}
      <motion.div
        style={{ y: stackY }}
        className="relative z-10 flex w-[56%] max-w-[180px] flex-col gap-1 py-6 sm:w-[44%]"
      >
        {rightStack.map((item, idx) => (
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

export default function Scene14() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-ink">
      <SunsetContent progress={scrollYProgress} />
    </section>
  );
}
