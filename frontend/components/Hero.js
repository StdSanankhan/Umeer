"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";

export default function Hero() {
  const [banners, setBanners] = useState([]);
  const [mounted, setMounted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState("show");
  const [isPaused, setIsPaused] = useState(false);

  const intervalRef = useRef(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/banners");
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        setBanners(data);
      } else {
        setBanners([
          { id: "f1", name: "FLEX COVER", image: "/assets/product1.png" },
          { id: "f2", name: "MAGSAFE WALLET", image: "/assets/product2.png" },
        ]);
      }
    } catch {
      setBanners([
        { id: "f1", name: "FLEX COVER", image: "/assets/product1.png" },
        { id: "f2", name: "MAGSAFE WALLET", image: "/assets/product2.png" },
      ]);
    }
  };

  const startCycle = useCallback((bannersArr) => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      if (isPausedRef.current) return; // skip tick while paused

      setPhase("exit");
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % bannersArr.length);
        setPhase("enter");
        setTimeout(() => setPhase("show"), 60);
      }, 1400);
    }, 3500);
  }, []);

  useEffect(() => {
    if (!mounted || banners.length < 1) return;

    setPhase("enter");
    setTimeout(() => setPhase("show"), 60);

    startCycle(banners);
    return () => clearInterval(intervalRef.current);
  }, [mounted, banners, startCycle]);

  const handlePause = () => {
    isPausedRef.current = true;
    setIsPaused(true);
  };

  const handleResume = () => {
    isPausedRef.current = false;
    setIsPaused(false);
  };

  if (!mounted || banners.length === 0) return <div className="h-screen bg-white" />;

  const getTransform = () => {
    if (phase === "enter") return "translateX(350%)";
    if (phase === "show")  return "translateX(0%)";
    if (phase === "exit")  return "translateX(-350%)";
    return "translateX(0%)";
  };

  const getTransition = () => {
    if (phase === "enter") return "none";
    if (phase === "show")  return "transform 1.8s cubic-bezier(0.12, 0.8, 0.2, 1)";
    if (phase === "exit")  return "transform 1.4s cubic-bezier(0.76, 0, 0.24, 1)";
    return "none";
  };

  const current = banners[currentIndex];

  return (
    <section
      className="relative h-screen overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at 10% 40%, rgba(255,160,185,0.22) 0%, transparent 55%), radial-gradient(ellipse at 90% 30%, rgba(140,190,255,0.22) 0%, transparent 55%), radial-gradient(ellipse at 50% 80%, rgba(180,150,240,0.12) 0%, transparent 60%), linear-gradient(135deg, #fdf6f9 0%, #f5f0fc 40%, #f0f6ff 100%)"
      }}
    >

      {/* Faded background Logo Asset */}
      <div className="absolute inset-0 z-[5] flex items-start justify-center pointer-events-none select-none pt-24 md:pt-32">
        <div className="relative w-[80vw] md:w-[70vw] h-[40vh] opacity-[0.25]">
          <Image 
            src="/assets/logo-bg.png" 
            alt="Flexora Logo" 
            fill 
            className="object-contain grayscale"
          />
        </div>
      </div>

      {/* Stationary 3D Podium */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center pt-20 md:pt-32">
        <div className="relative w-full max-w-5xl px-4 flex flex-col items-center">
          <div className="relative flex flex-col items-center justify-end w-[360px] h-[360px] md:w-[375px] md:h-[375px]">
            <div className="absolute bottom-[40px] md:bottom-[40px] left-1/2 -translate-x-1/2 w-[250px] md:w-[275px] h-[75px] md:h-[80px] z-0">
              <div className="absolute -bottom-4 md:-bottom-6 left-1/2 -translate-x-1/2 w-[130%] h-[90%] bg-black/30 blur-[20px] rounded-[50%]" />
              <div className="absolute top-[6px] md:top-[9px] left-0 w-full h-full bg-gradient-to-r from-gray-400 via-gray-100 to-gray-400 rounded-[50%] shadow-[inset_0_-5px_15px_rgba(0,0,0,0.2)] border border-gray-300" />
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#ffffff] via-[#f5f5f5] to-[#ececec] rounded-[50%] flex items-center justify-center border-b-[2px] border-white/80">
                <div className="w-[85%] h-[85%] rounded-[50%] border-[1px] border-white/90 shadow-[inset_0_4px_10px_rgba(0,0,0,0.08),_0_2px_4px_rgba(255,255,255,1)]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sliding Product — hover/touch pauses the loop */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pt-20 md:pt-32 overflow-hidden">
        <div
          className="relative flex items-center justify-center w-[360px] h-[360px] md:w-[375px] md:h-[375px] cursor-pointer"
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
          onTouchStart={handlePause}
          onTouchEnd={handleResume}
          onTouchCancel={handleResume}
        >
          <div
            className="absolute inset-0 flex items-center justify-center pb-[40px] md:pb-[40px]"
            style={{
              transform: getTransform(),
              transition: getTransition(),
            }}
          >
            <div className="relative w-[85%] h-[85%]">
              <Image
                src={current.image}
                alt={current.name}
                fill
                sizes="(max-width: 768px) 70vw, 40vw"
                className="object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.3)]"
                priority
              />
            </div>
          </div>


        </div>
      </div>

    </section>
  );
}
