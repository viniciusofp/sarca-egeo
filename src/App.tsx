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
import Scene9 from './sections/Scene9';
import Scene10 from './sections/Scene10';
import Scene11 from './sections/Scene11';
import Scene12 from './sections/Scene12';
import Scene13 from './sections/Scene13';
import Scene14 from './sections/Scene14';
import Scene15 from './sections/Scene15';
import DesktopNoticeOverlay from './DesktopNoticeOverlay';

const BASE = import.meta.env.BASE_URL;

function Sequence() {
  return (
    <>
      <Hero />
      <Scene2 />
      <Scene3 />
      <Scene4 />
      <Scene5 />
      <Scene7 />
      <Scene6 />
      <Scene8 />
      <Scene9 />
      <Scene10 />
      <Scene11 />
      <Scene12 />
      <Scene13 />
      <Scene14 />
      <Scene15 />
    </>
  );
}

export default function App() {
  return (
    <ReactLenis
      root
      options={{
        infinite: true,
        syncTouch: true
      }}
    >
      <div
        className="fixed inset-0 z-100 h-full w-full pointer-events-none bg-repeat bg-size-[30%] mix-blend-multiply opacity-20"
        style={{ backgroundImage: `url('${BASE}web/noisy-background.jpg')` }}
      />

      {/* respeita prefers-reduced-motion automaticamente */}
      <MotionConfig reducedMotion="user">
        <DesktopNoticeOverlay minWidth={1024} />
        <main className="font-sans">
          <Sequence />

          {/* Clone do início (Hero) para preencher a viewport na virada do loop */}
          <div aria-hidden="true">
            <Hero />
          </div>
        </main>
      </MotionConfig>
    </ReactLenis>
  );
}
