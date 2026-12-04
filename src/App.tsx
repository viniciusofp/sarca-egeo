import { ReactLenis } from 'lenis/react';
import { MotionConfig } from 'motion/react';
import Hero from './sections/Hero';
import Scene2 from './sections/Scene2';
import Scene3 from './sections/Scene3';
import Scene4 from './sections/Scene4';
import Scene5 from './sections/Scene5';
import Scene6 from './sections/Scene6';
import Scene7 from './sections/Scene7';
import Scene8 from './sections/Scene8';

const BASE = import.meta.env.BASE_URL;

export default function App() {
  return (
    <ReactLenis root>
      <div
        className="fixed inset-0 w-full h-full bg-repeat pointer-events-none z-100 bg-size-[30%] mix-blend-multiply opacity-20"
        style={{ backgroundImage: `url('${BASE}web/noisy-background.jpg')` }}
      ></div>
      {/* respeita prefers-reduced-motion automaticamente */}
      <MotionConfig reducedMotion="user">
        <main className="font-sans">
          <Hero />
          <Scene2 />
          <Scene3 />
          <Scene4 />
          <Scene5 />
          <Scene6 />
          <Scene7 />
          <Scene8 />
        </main>
      </MotionConfig>
    </ReactLenis>
  );
}
