import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue
} from 'motion/react';

const BASE = import.meta.env.BASE_URL;
const ease = [0.16, 1, 0.3, 1] as const;

type VideoItem = {
  id: string;
  src: string;
  tag: string;
  title: string;
  speed: number;
  rotate: number;
};

const videos: VideoItem[] = [
  {
    id: 'azul-verao',
    src: 'web/12-1.mp4',
    tag: 'Abordagem 01',
    title: 'Azulão Chapado & Luz Solar',
    speed: 45,
    rotate: -1.5
  },
  {
    id: 'por-do-sol',
    src: 'web/12-2.mp4',
    tag: 'Abordagem 02',
    title: 'Degradê & Pôr do Sol Cenográfico',
    speed: -35,
    rotate: 1.5
  }
];

function SceneVideoCard({
  video,
  progress,
  index
}: {
  video: VideoItem;
  progress: MotionValue<number>;
  index: number;
}) {
  const y = useTransform(progress, [0, 1], [video.speed, -video.speed]);

  return (
    <motion.div style={{ y }} className="flex flex-col">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease, delay: index * 0.14 }}
      >
        <div
          style={{ rotate: `${video.rotate}deg` }}
          className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-ink shadow-2xl shadow-black/30 md:rounded-3xl"
        >
          <video
            src={`${BASE}${video.src}`}
            autoPlay
            muted
            loop
            playsInline
            className="h-[120%] w-[120%] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Scene12() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  return (
    <section className="relative overflow-hidden bg-paper px-[6vw] py-[18vh] text-ink">
      <div ref={ref} className="relative mx-auto max-w-[1600px]">
        {/* Cabeçalho e Texto Editorial */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease }}
          className="relative z-20 max-w-4xl text-center mx-auto"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink">
            Direção de Arte
          </p>

          <h2 className="mt-5 font-display text-5xl font-extrabold uppercase leading-none tracking-tight text-sun">
            Códigos Visuais da Praia
          </h2>

          <div className="mt-16 space-y-5 text-pretty text-left text-base leading-relaxed text-ink/80 md:text-sm columns-3 gap-8">
            <p>
              Encontramos duas formas de traduzir os códigos visuais da praia
              através das cores. A primeira parte é de um azulão chapado, que,
              complementado por uma iluminação solar e quente, remete à energia
              de um dia de verão.
            </p>
            <p>
              A segunda explora a atmosfera do pôr do sol, com uma proposta de
              material cenográfico que nos permite trabalhar o degradê de forma
              mais artística, explorando diferentes nuances de cor até chegarmos
              à tonalidade ideal para a campanha.
            </p>
            <p className="text-ink/75">
              Em ambos os cenários, a areia de praia e os objetos cenográficos
              entram como elementos de composição, criando texturas, contrastes
              e profundidade, sem a necessidade de reproduzir uma praia de forma
              literal.
            </p>
          </div>
        </motion.div>

        {/* Dois Vídeos em 16:9 */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-2 md:gap-8 lg:gap-12">
          {videos.map((video, index) => (
            <SceneVideoCard
              key={video.id}
              video={video}
              progress={scrollYProgress}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
