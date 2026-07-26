"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';

const slides = [
  { id: 1, name: "Neon Jacket", image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=800&q=80", price: "$149.99" },
  { id: 2, name: "Cyber Sneakers", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80", price: "$249.99" },
  { id: 3, name: "Holographic Bag", image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80", price: "$79.99" },
  { id: 4, name: "Void Glasses", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80", price: "$129.99" },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-white">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-100/40 via-white to-white z-0 pointer-events-none"></div>
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-yellow-500/10 blur-[150px] z-0 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-yellow-600/10 blur-[150px] z-0 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full max-w-7xl px-4 pt-20">
        
        {/* Title / Text area */}
        <div className="text-center mb-10 z-20">
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-[0.2em] neon-glow-text mb-4 text-gray-900">
            Future Ready
          </h1>
          <p className="text-gray-500 text-lg md:text-xl tracking-wider">
            Step into the next generation of style.
          </p>
        </div>

        {/* 3D Podium & Slider Container */}
        <div 
          className="relative flex justify-center items-end w-full h-[300px] md:h-[450px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          
          {/* Products Slider */}
          <div className="absolute top-0 w-full h-full flex justify-center items-center overflow-hidden">
            {slides.map((slide, index) => {
              let state = 'hidden';
              if (index === currentIndex) state = 'active';
              else if (index === (currentIndex - 1 + slides.length) % slides.length) state = 'exit';
              else if (index === (currentIndex + 1) % slides.length) state = 'enter';

              let transform = 'translateX(350%)';
              let opacity = 0;
              let zIndex = 0;
              let transition = 'none';

              if (state === 'active') {
                transform = 'translateX(0%)';
                opacity = 1;
                zIndex = 10;
                transition = 'transform 1.8s cubic-bezier(0.12, 0.8, 0.2, 1), opacity 0.5s';
              } else if (state === 'exit') {
                transform = 'translateX(-350%)';
                opacity = 0;
                zIndex = 5;
                transition = 'transform 1.4s cubic-bezier(0.76, 0, 0.24, 1), opacity 1.4s';
              } else if (state === 'enter') {
                transform = 'translateX(350%)';
                opacity = 0;
                zIndex = 5;
                transition = 'none'; // Snap to right without animating
              }

              return (
                <div 
                  key={slide.id}
                  className="absolute flex flex-col items-center justify-center pb-12"
                  style={{
                    transform,
                    opacity,
                    zIndex,
                    transition: state === 'enter' ? 'none' : transition,
                  }}
                >
                  <div className="relative w-48 h-48 md:w-64 md:h-64 object-contain filter drop-shadow-[0_40px_40px_rgba(212,175,55,0.4)] animate-[float_4s_ease-in-out_infinite]">
                    {/* Using standard img to avoid Next.js Image optimization issues with external URLs when not configured */}
                    <img 
                      src={slide.image} 
                      alt={slide.name} 
                      className="w-full h-full object-cover rounded-full border-4 border-[#d4af37]/20"
                    />
                  </div>
                  <div className="mt-6 text-center bg-white/80 backdrop-blur-md px-6 py-2 rounded-full border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-bold tracking-widest text-gray-900">{slide.name}</h3>
                    <p className="text-[#d4af37] font-mono font-bold">{slide.price}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3D Podium (Pure CSS) */}
          <div className="absolute bottom-0 w-[250px] h-[60px] md:w-[400px] md:h-[80px] perspective-[1000px] z-0">
            <div className="w-full h-full relative transform-style-3d rotate-x-[60deg]">
              {/* Podium Top */}
              <div className="absolute inset-0 rounded-[50%] bg-gradient-to-b from-gray-100 to-white border-[3px] border-[#d4af37]/50 box-shadow-[inset_0_0_20px_rgba(212,175,55,0.3)] neon-glow-box"></div>
              {/* Podium Body/Shadow */}
              <div className="absolute top-[50%] w-full h-[150px] bg-gradient-to-b from-gray-200 to-white rounded-[50%] translate-y-[-20%] translate-z-[-50px] blur-[20px] opacity-80"></div>
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
