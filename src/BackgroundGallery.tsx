
'use client';

import { useCallback, useEffect, useState } from 'react';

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

export default function BackgroundGallery() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive(current => (current + 1) % backgrounds.length);
  }, []);

  const previous = useCallback(() => {
    setActive(current =>
      (current - 1 + backgrounds.length) % backgrounds.length
    );
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;

      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        next();
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        previous();
      }

      if (event.key === '1') setActive(0);
      if (event.key === '2') setActive(1);
      if (event.key === '3') setActive(2);
      if (event.key === '4') setActive(3);
      if (event.key === '5') setActive(4);
      if (event.key === '6') setActive(5);
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [next, previous]);

  return (
    <main className="relative h-screen w- overflow-hidden bg-black cursor-none">

      {/* BACKGROUND 01 - LINE WAVES */}
      <div
        className={`absolute inset-0 transition-all duration-[1400ms] ease-in-out ${
          active === 0
            ? 'z-1 opacity-50 blur-0 scale-100'
            : 'z-0 opacity-0 blur-xl scale-[1.04] pointer-events-none'
        }`}
      >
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
      </div>

      {/* BACKGROUND 02 - TOPOGRAPHY */}
      <div
        className={`absolute inset-0 transition-all duration-[1400ms] bg-teal-950 ease-in-out ${
          active === 1
            ? 'z-10 opacity-100 blur-0 scale-100'
            : 'z-0 opacity-0 blur-xl scale-[1.04] pointer-events-none'
        }`}
      >
        <Topography />
      </div>



      {/* BACKGROUND 03 - LIGHTFALL */}
            <div
              className={`absolute inset-0 transition-all duration-[1400ms] bg-black ease-in-out ${
                active === 2
                  ? 'z-10 opacity-100 blur-0 scale-100'
                  : 'z-0 opacity-0 blur-xl scale-[1.04] pointer-events-none'
              }`}
            >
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
            </div>
      
      
      {/* BACKGROUND 04 - PIXEL SNOW */}
      <div
        className={`absolute inset-0 transition-all duration-[1400ms] ease-in-out ${
          active === 3
            ? 'z-10 opacity-100 blur-0 scale-100'
            : 'z-0 opacity-0 blur-xl scale-[1.04] pointer-events-none'
        }`}
      >
        <PixelSnow
          className="absolute inset-0"
        />
      </div>




    {/* BACKGROUND 05 - IRIDESCENCE 
    <div
      className={`absolute inset-0 transition-all duration-[1400ms] ease-in-out ${
        active === 4
          ? 'z-10 opacity-100 blur-0 scale-100'
          : 'z-0 opacity-0 blur-xl scale-[1.04] pointer-events-none'
      }`}
    >
      <Iridescence
        className="absolute inset-0"
        color={[0.797, 0.214, 0.891]}
        speed={0.5}
        amplitude={0.47}
        mouseReact={false}
        scale={1.4}
        detail={9}
        rotation={0}
        warp={1.8}
        saturation={0.6}
        brightness={0.8}
        contrast={2}
        opacity={1}
      />
    </div>*/}




    {/* BACKGROUND 06 - SLICEDWAVES */}
    <div
      className={`absolute inset-0 transition-all duration-[1400ms] ease-in-out ${
        active === 4
          ? 'z-10 opacity-100 blur-0 scale-100'
          : 'z-0 opacity-0 blur-xl scale-[1.04] pointer-events-none'
      }`}
    >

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
    </div>





    {/* BACKGROUND 07 - PLASMA */}
    <div
      className={`absolute inset-0 transition-all duration-[1400ms] ease-in-out ${
        active === 5
          ? 'z-10 opacity-100 blur-0 scale-100'
          : 'z-0 opacity-0 blur-xl scale-[1.04] pointer-events-none'
      }`}
    >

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
            className="relative z-10 max-h-[65vh] max-w-[55vw] object-contain "
          />

        </div>

      </div>

    </main>
  );
}
