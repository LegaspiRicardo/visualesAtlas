
'use client';

import { useCallback, useEffect, useState } from 'react';

import LineWaves from './component/LineWaves';
import Topography from './component/Topography';

const backgrounds = [
  { name: 'Line Waves', number: '01' },
  { name: 'Topography', number: '02' },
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
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [next, previous]);

  return (
    <main className="relative h-screen w- overflow-hidden bg-black">

      {/* BACKGROUND 01 - LINE WAVES */}
      <div
        className={`absolute inset-0 transition-all  duration-[1400ms] bg-black ease-in-out ${
          active === 0
            ? 'z-1 opacity-50 blur-0 scale-100 '
            : 'z-0 opacity-0 blur-xl scale-[1.04] pointer-events-none '
        }`}
      >
        <LineWaves
          className="absolute inset-0 bg-black"
          color1="#ffd9a0"
          color2="#ffb45e"
          color3="#fff0d6"
          speed={0.3}
          lineCount={29}
          brightness={1.5}
          glow={0.6}
          rotation={-33}
        />
      </div>

      {/* BACKGROUND 02 - TOPOGRAPHY */}
      <div
        className={`absolute inset-0 transition-all duration-[1400ms] bg-emerald-950 ease-in-out ${
          active === 1
            ? 'z-10 opacity-100 blur-0 scale-100'
            : 'z-0 opacity-0 blur-xl scale-[1.04] pointer-events-none'
        }`}
      >
        <Topography />
      </div>

      {/* CENTRAL FLOATING IMAGE */}
      <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">

        <div className="relative flex items-center justify-center">

          {/* SOFT GLOW */}
          <div className="absolute inset-0 scale-110 rounded-full bg-white/60 blur-[20px]" />

          {/* IMAGE */}
          <img
            src="/LOGOATLAS.png"
            alt="Imagen central"
            className="relative z-10 max-h-[50vh] max-w-[40vw] pt-8 object-contain "
          />

        </div>

      </div>

    </main>
  );
}
