import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue
} from 'motion/react';

const BASE = import.meta.env.BASE_URL;
const ease = [0.16, 1, 0.3, 1] as const;

type ScenePair = {
  id: string;
  beforeSrc: string; // Close-up (Antes)
  afterSrc: string; // Zoom out com props (Depois)
  aspect: string;
  rotate: number;
  speed: number;
  offsetClass?: string;
};

const pairs: ScenePair[] = [
  {
    id: '01',
    beforeSrc: 'web/09-01-a.png',
    afterSrc: 'web/09-01-b.png',
    aspect: 'aspect-video',
    rotate: -1.5,
    speed: 45,
    offsetClass: 'md:mt-0'
  },
  {
    id: '02',
    beforeSrc: 'web/09-02-a.png',
    afterSrc: 'web/09-02-b.png',
    aspect: 'aspect-video',
    rotate: 1.5,
    speed: -35,
    offsetClass: 'md:mt-20'
  },
  {
    id: '03',
    beforeSrc: 'web/09-03-a.png',
    afterSrc: 'web/09-03-b.png',
    aspect: 'aspect-video',
    rotate: -1,
    speed: 55,
    offsetClass: 'md:mt-8'
  }
];

function ZoomOutPairCard({
  pair,
  progress,
  index
}: {
  pair: ScenePair;
  progress: MotionValue<number>;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  // Parallax vertical sutil mantendo a linguagem do Scene6
  const y = useTransform(progress, [0, 1], [pair.speed, -pair.speed]);

  // Revelação automática conforme o scroll passa pela seção (se o usuário não estiver arrastando)
  useMotionValueEvent(progress, 'change', (latest) => {
    if (isDragging) return;
    // Mapeia o progresso do scroll entre 0.25 e 0.75 para deslizar de 85% (close) até 15% (zoom out)
    const start = 0.2 + index * 0.06;
    const end = 0.65 + index * 0.06;
    const clamped = Math.min(Math.max((latest - start) / (end - start), 0), 1);
    setSliderPos(85 - clamped * 70);
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging && e.pointerType !== 'mouse') return;
    if (!isDragging && e.buttons !== 1) return;

    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
    setSliderPos((x / rect.width) * 100);
  };

  return (
    <motion.div
      style={{ y }}
      className={`relative flex flex-col ${pair.offsetClass ?? ''}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease, delay: index * 0.12 }}
      >
        <div
          ref={cardRef}
          style={{ rotate: `${pair.rotate}deg` }}
          onPointerDown={(e) => {
            setIsDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            const rect = e.currentTarget.getBoundingClientRect();
            const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
            setSliderPos((x / rect.width) * 100);
          }}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setIsDragging(false)}
          onPointerCancel={() => setIsDragging(false)}
          className={`group relative cursor-ew-resize select-none overflow-hidden rounded-2xl bg-ink shadow-2xl shadow-black/30 md:rounded-3xl ${pair.aspect}`}
        >
          {/* CAMADA BASE: DEPOIS (Zoom Out revelando os props) */}
          <img
            src={`${BASE}${pair.afterSrc}`}
            alt={`${pair.id} - Zoom Out`}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />

          {/* CAMADA SUPERIOR RECORTADA: ANTES (Close-up) */}
          <div
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            className="absolute inset-0 overflow-hidden"
          >
            <img
              src={`${BASE}${pair.beforeSrc}`}
              alt={`${pair.id} - Close-up`}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>

          {/* LINHA DIVISÓRIA E CONTROLE */}
          <div
            style={{ left: `${sliderPos}%` }}
            className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-paper/90 shadow-[0_0_12px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/40 bg-ink/80 text-paper backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="opacity-90"
              >
                <path
                  d="M5.5 4L2 8L5.5 12M10.5 4L14 8L10.5 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* BADGES DE ESTADO (ANTES / DEPOIS) */}
          <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em]">
            <span
              style={{ opacity: sliderPos < 82 ? 1 : 0 }}
              className="rounded-full bg-paper/85 px-3 py-1 text-ink backdrop-blur-md transition-opacity duration-200"
            >
              Zoom Out
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Scene9() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  return (
    <section className="relative overflow-hidden bg-paper px-[6vw] py-[18vh] text-ink">
      <div ref={ref} className="relative mx-auto">
        {/* Cabeçalho / Texto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease }}
          className="relative z-30 max-w-4xl mx-auto"
        >
          <h2 className="mt-5 font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-center text-balance text-sky">
            Zoom out revela interações inusitadas e fashion com props
          </h2>
        </motion.div>

        {/* Grid dos 3 Pares (Antes e Depois) */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-3 md:gap-8 lg:gap-12">
          {pairs.map((pair, index) => (
            <ZoomOutPairCard
              key={pair.id}
              pair={pair}
              progress={scrollYProgress}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
