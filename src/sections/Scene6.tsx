import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue
} from 'motion/react';

const BASE = import.meta.env.BASE_URL;
const ease = [0.16, 1, 0.3, 1] as const;

type Media = {
  type: 'img' | 'video';
  src: string;
  aspect: string; // classe de aspect ratio
  pos: string; // posição e largura (mobile + desktop)
  rotate: number;
  z: number;
  speed: number; // intensidade do parallax em px
  floatY: number;
  duration: number;
};

const items: Media[] = [
  {
    type: 'video',
    src: 'web/06-01.mp4',
    aspect: 'aspect-9/16',
    pos: 'left-[6%] top-[0%] w-[52%] md:left-[50%] md:top-[-12%] md:w-[16%]',
    rotate: -2,
    z: 31,
    speed: 70,
    floatY: 0,
    duration: 7
  },
  {
    type: 'img',
    src: 'web/06-01.webp',
    aspect: 'aspect-4/3',
    pos: 'right-[56%] top-[10%] w-[38%] md:right-[3%] md:top-[-6%] md:w-[25%]',
    rotate: 3,
    z: 10,
    speed: 120,
    floatY: 0,
    duration: 8
  },
  {
    type: 'img',
    src: 'web/06-02.webp',
    aspect: 'aspect-square',
    pos: 'right-[28%] top-[26%] w-[58%] md:right-[0%] md:top-[32%] md:w-[26%]',
    rotate: 1,
    z: 30,
    speed: 40,
    floatY: 0,
    duration: 9
  },
  {
    type: 'video',
    src: 'web/06-02.mp4',
    aspect: 'aspect-video',
    pos: 'left-[4%] top-[48%] w-[38%] md:left-[0%] md:top-[26%] md:w-[30%]',
    rotate: -3,
    z: 25,
    speed: 140,
    floatY: 0,
    duration: 6.5
  },
  {
    type: 'img',
    src: 'web/06-03.webp',
    aspect: 'aspect-9/16',
    pos: 'left-[52%] top-[58%] w-[42%] md:left-[34.5%] md:top-[30%] md:w-[12%]',
    rotate: 2,
    z: 30,
    speed: 90,
    floatY: 0,
    duration: 7.5
  },
  {
    type: 'img',
    src: 'web/06-04.webp',
    aspect: 'aspect-[1/1]',
    pos: 'left-[18%] top-[76%] w-[48%] md:left-[50%] md:top-[40%] md:w-[20%]',
    rotate: -1,
    z: 35,
    speed: 50,
    floatY: 0,
    duration: 8.5
  }
];

function Floating({
  item,
  progress,
  index
}: {
  item: Media;
  progress: MotionValue<number>;
  index: number;
}) {
  const y = useTransform(progress, [0, 1], [item.speed, -item.speed]);

  return (
    <motion.div
      style={{ y, zIndex: item.z }}
      className={`absolute ${item.pos}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease, delay: index * 0.08 }}
      >
        <motion.div
          style={{ rotate: item.rotate }}
          animate={{ y: [0, -item.floatY, 0] }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.4
          }}
          className={`overflow-hidden rounded-2xl bg-ink shadow-black/40 md:rounded-3xl ${item.aspect}`}
        >
          {item.type === 'video' ? (
            <video
              src={`${BASE}${item.src}`}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              src={`${BASE}${item.src}`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Scene6() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  return (
    <section className="relative overflow-hidden bg-paper px-[6vw] pt-[20vh] text-ink">
      <div ref={ref} className="relative">
        {/* Texto */}
        <div className="relative z-40 md:max-w-[min(34rem,36vw)]">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky">
            Direção de Arte
          </p>
          <h2 className="mt-5 font-display text-8xl font-extrabold uppercase leading-[0.95] tracking-tight">
            Iluminação
          </h2>
          <p className="mt-8 text-pretty text-base leading-relaxed text-ink/80 max-w-md">
            Ela carrega a característica forte do sol de praia, que dá aquele
            suor e preenche a cena com essa sensação de calor que pede um
            “sorvetinho”.
          </p>
        </div>

        {/* Montagem flutuante */}
        <div className="relative h-[80svh] translate-y-[5svh] md:absolute md:inset-0 md:mt-0 md:h-auto ">
          {items.map((item, i) => (
            <Floating
              key={item.src}
              item={item}
              progress={scrollYProgress}
              index={i}
            />
          ))}
        </div>

        {/* Reserva a altura da montagem no desktop */}
        <div className="hidden md:block md:h-[70svh]" />
      </div>
    </section>
  );
}
