"use client";

import { useEffect, useRef } from "react";

export default function ParticleText({ text }) {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const animationFrame = useRef(null);
  const mouse = useRef({ x: -1000, y: -1000, radius: 100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    
    const init = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "black";
      const fontSize = window.innerWidth < 768 ? 40 : 80;
      ctx.font = `bold ${fontSize}px Outfit`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const newTargetPoints = [];
      const step = window.innerWidth < 768 ? 5 : 4;

      for (let y = 0; y < canvas.height; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
          const index = (y * canvas.width + x) * 4;
          if (imageData.data[index + 3] > 128) {
            newTargetPoints.push({ x, y });
          }
        }
      }

      const poolSize = Math.max(newTargetPoints.length, 1500);
      if (particles.current.length < poolSize) {
        for (let i = particles.current.length; i < poolSize; i++) {
          particles.current.push(new Particle(canvas.width, canvas.height));
        }
      }

      const currentParticles = particles.current;
      const shuffledTargets = [...newTargetPoints].sort(() => Math.random() - 0.5);

      currentParticles.forEach((p, i) => {
        if (i < shuffledTargets.length) {
          p.setTarget(shuffledTargets[i].x, shuffledTargets[i].y);
          p.active = true;
        } else {
          p.setTarget(p.x + (Math.random() - 0.5) * 50, canvas.height + 100);
          p.active = false;
        }
      });
    };

    class Particle {
      constructor(w, h) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.targetX = this.x;
        this.targetY = this.y;
        this.vx = 0;
        this.vy = 0;
        this.size = 1.2;
        this.color = "#111111";
        this.active = true;
        this.friction = 0.92;
        this.ease = 0.015;
      }

      setTarget(x, y) {
        this.targetX = x;
        this.targetY = y;
      }

      update(m) {
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        this.vx += dx * this.ease;
        this.vy += dy * this.ease;
        
        const mdx = m.x - this.x;
        const mdy = m.y - this.y;
        const distance = Math.sqrt(mdx * mdx + mdy * mdy);
        const maxDistance = m.radius;

        if (distance < maxDistance) {
          const forceDirectionX = mdx / distance;
          const forceDirectionY = mdy / distance;
          const force = (maxDistance - distance) / maxDistance;
          this.vx -= forceDirectionX * force * 1.5;
          this.vy -= forceDirectionY * force * 1.5;
        }

        this.vx *= this.friction;
        this.vy *= this.friction;
        
        const maxVel = 5;
        this.vx = Math.max(-maxVel, Math.min(maxVel, this.vx));
        this.vy = Math.max(-maxVel, Math.min(maxVel, this.vy));

        this.x += this.vx;
        this.y += this.vy;
      }

      draw(ctx) {
        if (!this.active && this.y > ctx.canvas.height) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current.forEach((p) => {
        p.update(mouse.current);
        p.draw(ctx);
      });
      animationFrame.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.x = e.clientX - rect.left;
      mouse.current.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.current.x = -1000;
      mouse.current.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    init();
    if (!animationFrame.current) animate();

    const handleResize = () => { init(); };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    };
  }, [text]);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-[150px] md:h-[200px]"
      style={{ touchAction: 'none' }}
    />
  );
}
