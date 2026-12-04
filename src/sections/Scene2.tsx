import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const BASE = import.meta.env.BASE_URL;
const ease = [0.16, 1, 0.3, 1] as const;

export default function Scene2() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  // a imagem se move mais devagar que a página e dá um zoom sutil
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-sky">
      {/* Imagem de fundo com parallax */}
      <motion.img
        src={`${BASE}web/02.webp`}
        alt="Homem sentado numa prancha de surfe tomando um picolé, ao lado de um ventilador e uma caixa térmica"
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
      />

      {/* Degradê para garantir leitura do texto à esquerda */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/45 via-black/10 to-transparent" />

      {/* Texto */}
      <div className="relative z-10 flex min-h-screen items-start px-[6vw] pb-[10vh] pt-[10vh] md:pt-[12vh]">
        <div className="max-w-[min(92vw,26rem)]">
          <h2 className="font-display text-5xl text-balance font-extrabold uppercase leading-[1.05] text-sun">
            Um gostinho do novo lançamento
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, ease, delay: 0.4 }}
            className="mt-[4vh]  max-w-prose text-sm leading-relaxed text-white font-light"
          >
            A partir da nossa conversa com{' '}
            <strong className="font-black">O BOTICÁRIO</strong>, apresentamos
            aqui mais ideias de como podemos solucionar criativamente a
            campanha, utilizando os códigos da praia a favor do personagem e de
            uma linguagem nativa do digital, com muita personalidade e sacadas
            inteligentes de interação entre talentos e ambientação.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
