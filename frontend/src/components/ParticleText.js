"use client";

import { useEffect, useRef } from 'react';

export default function ParticleText({ text = "FLEXORA" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    
    // Set proper size
    const setCanvasSize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = 200; // Fixed height for text area
    };
    setCanvasSize();

    let particlesArray = [];
    const mouse = {
      x: null,
      y: null,
      radius: 100
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    
    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      setCanvasSize();
      init();
    });
    resizeObserver.observe(canvas.parentElement);

    class Particle {
      constructor(x, y) {
        this.x = x + Math.random() * 20 - 10;
        this.y = y + Math.random() * 20 - 10;
        this.baseX = x;
        this.baseY = y;
        this.size = 2;
        this.density = (Math.random() * 30) + 1;
        this.color = '#d4af37';
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update() {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        let maxDistance = mouse.radius;
        let force = (maxDistance - distance) / maxDistance;
        let directionX = forceDirectionX * force * this.density;
        let directionY = forceDirectionY * force * this.density;

        if (distance < mouse.radius) {
          this.x -= directionX;
          this.y -= directionY;
          this.color = '#1a1a1a';
        } else {
          if (this.x !== this.baseX) {
            let dx = this.x - this.baseX;
            this.x -= dx / 10;
          }
          if (this.y !== this.baseY) {
            let dy = this.y - this.baseY;
            this.y -= dy / 10;
          }
          this.color = '#d4af37';
        }
      }
    }

    function init() {
      particlesArray = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const fontSize = Math.min(canvas.width / 5, 120);
      ctx.fillStyle = 'white';
      ctx.font = `900 ${fontSize}px "Arial"`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);
      
      const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);
      
      for (let y = 0, y2 = textCoordinates.height; y < y2; y += 4) {
        for (let x = 0, x2 = textCoordinates.width; x < x2; x += 4) {
          if (textCoordinates.data[(y * 4 * textCoordinates.width) + (x * 4) + 3] > 128) {
            let positionX = x;
            let positionY = y;
            particlesArray.push(new Particle(positionX, positionY));
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].draw();
        particlesArray[i].update();
      }
      requestAnimationFrame(animate);
    }

    // Delay init slightly to ensure font/canvas is ready
    setTimeout(() => {
      init();
      animate();
    }, 100);

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      resizeObserver.disconnect();
    };
  }, [text]);

  return (
    <div className="w-full flex justify-center items-center py-12 overflow-hidden bg-white relative z-10">
      <canvas ref={canvasRef} className="block w-full max-w-5xl cursor-crosshair"></canvas>
    </div>
  );
}
