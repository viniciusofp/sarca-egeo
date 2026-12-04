import { motion } from 'motion/react';

const BASE = import.meta.env.BASE_URL;
const ease = [0.16, 1, 0.3, 1] as const;

export default function Scene7() {
  return (
    <section className="bg-sky text-ink">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease }}
        className=""
      >
        <video
          src={`${BASE}web/11.mp4`}
          poster={`${BASE}web/11.mp4`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="aspect-video w-full  bg-ink object-cover"
        />
      </motion.div>
    </section>
  );
}
