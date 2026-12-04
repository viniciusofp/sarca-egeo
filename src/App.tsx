import { ReactLenis } from 'lenis/react';
import { MotionConfig } from 'motion/react';
import Hero from './sections/Hero';
import Scene from './sections/Scene';

export default function App() {
  return (
    <ReactLenis root>
      {/* respeita prefers-reduced-motion automaticamente */}
      <MotionConfig reducedMotion="user">
        <main className="font-sans">
          <Hero />
          <Scene
            n="01"
            title="O ponto de partida"
            text="Aqui entra o texto do tratamento."
          />
        </main>
      </MotionConfig>
    </ReactLenis>
  );
}
