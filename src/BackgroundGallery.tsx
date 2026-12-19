'use client';

import { useEffect, useState } from 'react';

import LineWaves from './component/LineWaves';
import Topography from './component/Topography';
import Lightfall from './component/Lightfall';
import PixelSnow from './component/PixelSnow';
import SlicedWaves from './component/SlicedWaves';
import Plasma from './component/Plasma';


const backgrounds = [
  { name: 'Line Waves', number: '01' },
  { name: 'Topography', number: '02' },
  { name: 'Lightfall', number: '03' },
  { name: 'PixelSnow', number: '04' },
  { name: 'SlicedWaves', number: '05' },
  { name: 'Plasma', number: '06' },
];


function ActiveBackground({ active }: { active: number }) {
  switch (active) {
    case 0:
      return (
        <LineWaves
          className="absolute inset-0"
          color1="#ffffff"
          color2="#e99244"
          color3="#d6300a"
          speed={0.3}
          lineCount={50}
          brightness={1.5}
          glow={0.6}
          rotation={-33}
        />
      );

    case 1:
      return <Topography />;

    case 2:
      return (
        <Lightfall
          className="absolute inset-0"
          colors={['#ffffff', '#e99244', '#d6300a']}
          backgroundColor="#000102"
          speed={0.15}
          streakCount={5}
          streakWidth={0.6}
          streakLength={0.6}
          glow={1.45}
          density={0.6}
          twinkle={0.35}
          zoom={2.1}
          backgroundGlow={0}
          headGlow={0.6}
          depth={1.4}
          bloom={0.15}
          opacity={1}
          mouseInteraction={false}
          mouseStrength={0}
          mouseRadius={0}
          lens={0.15}
          holdToWarp={true}
          intro={true}
        />
      );

    case 3:
      return <PixelSnow className="absolute inset-0" />;

    case 4:
      return (
        <SlicedWaves
          color1="#000000"
          color2="#f22020"
          color3="#656871"
          ribbons={5}
          spacing={15}
          perspective={0.35}
          blur={0}
          glow={0.75}
          position={0.45}
          mouseInteraction
          barWidth={0.2}
          ribbonHeight={0.16}
          spread={0.185}
          amplitude={0.195}
          frequency={1.1}
          curve={0.5}
          slices={0}
          speed={-0.25}
          brightness={0.95}
          rotation={0}
          grain={0}
          fade={0}
          opacity={1}
          intro
          lightMode={false}
        />
      );

    case 5:
      return (
        <Plasma
          color="#309ed1"
          speed={1.1}
          direction="forward"
          scale={2}
          twist={0}
          softness={0.5}
          shine={0}
          mouseInteractive
          wave={2.5}
          brightness={1.2}
          grain={0}
          quality={0.75}
          fade={0}
          opacity={1}
          intro
          lightMode={false}
        />
      );

    default:
      return null;
  }
}



export default function BackgroundGallery() {
  const [active, setActive] = useState(0);
  const backgroundColor =
  active === 1 || active === 3
    ? 'bg-emerald-900'
    : 'bg-black';
    const mostrarAdornos = active === 1 || active === 3;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;

      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) return;

      if (event.key === 'ArrowRight') {
        setActive(current => (current + 1) % backgrounds.length);
      }

      if (event.key === 'ArrowLeft') {
        setActive(current =>
          (current - 1 + backgrounds.length) % backgrounds.length
        );
      }

      const number = Number(event.key);

      if (number >= 1 && number <= backgrounds.length) {
        setActive(number - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);




  
  return (
      <main className={`relative h-screen w-full overflow-hidden ${backgroundColor} cursor-none`}>

        {/* ADORNOS NAVIDEÑOS */}
        <div
              className="pointer-events-none absolute inset-0 z-40 flex items-start justify-between"
              style={{
                opacity: mostrarAdornos ? 1 : 0,
                transition: 'opacity 1.5s ease-in-out',
                visibility: mostrarAdornos ? 'visible' : 'visible',
              }}
            >
          <img
            src="/Lazo3.png"
            alt=""
            className="mr-auto w-6/12"
          />

          <img
            src="/Lazo2.png"
            alt=""
            className="ml-auto w-6/12"
          />
        </div>

        {/* ACTIVE BACKGROUND */}
        <div className="absolute inset-0">
          <ActiveBackground key={active} active={active} />
        </div>

        {/* CENTRAL FLOATING IMAGE */}
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
          <div className="relative flex items-center justify-center">

            {/* SOFT GLOW */}
            <div className="absolute inset-5 scale-110 rounded-full bg-white/90 blur-[50px]" />

            {/* IMAGE */}
            <img
              src="/LOGOATLAS.png"
              alt="Imagen central"
              className="relative z-10 max-h-[70vh] max-w-[60vw] object-contain"
            />

          </div>
        </div>

      </main>
  );
}
