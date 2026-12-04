import { ReactLenis } from 'lenis/react';
import { MotionConfig } from 'motion/react';
import Hero from './sections/Hero';
import Scene2 from './sections/Scene2';
import Scene3 from './sections/Scene3';
import Scene4 from './sections/Scene4';

export default function App() {
  return (
    <ReactLenis root>
      {/* respeita prefers-reduced-motion automaticamente */}
      <MotionConfig reducedMotion="user">
        <main className="font-sans">
          <Hero />
          <Scene2 />
          <Scene3 />
          <Scene4 />
        </main>
      </MotionConfig>
    </ReactLenis>
  );
}
