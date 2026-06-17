'use client';

import React, { useEffect, useRef } from 'react';

export const ThreeDBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animationFrameId: number;
    let time = 0;

    const animate = () => {
      time += 0.01;

      // Dark purple-blue background gradient
      const gradientBg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradientBg.addColorStop(0, '#0a0015');
      gradientBg.addColorStop(0.5, '#1a0a3d');
      gradientBg.addColorStop(1, '#0f0020');
      ctx.fillStyle = gradientBg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw neon purple flowing lines
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const lines = 8;
      for (let i = 0; i < lines; i++) {
        const hue = 280 + Math.sin(time * 0.5 + i) * 20;
        const saturation = 100;
        const lightness = 50 + Math.cos(time * 0.3 + i) * 10;
        ctx.strokeStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
        ctx.globalAlpha = 0.6 + Math.sin(time * 0.4 + i) * 0.2;

        ctx.beginPath();
        const startY = (canvas.height / lines) * i;
        const offsetAmount = 100 + Math.sin(time * 0.5 + i) * 50;
        
        ctx.moveTo(-100, startY);
        
        for (let x = 0; x <= canvas.width + 100; x += 50) {
          const waveY = startY + Math.sin((x * 0.005 + time * 0.3 + i) * Math.PI) * offsetAmount;
          ctx.lineTo(x, waveY);
        }
        
        ctx.stroke();
      }

      // Add some secondary wave lines with different curves
      const secondaryLines = 5;
      for (let i = 0; i < secondaryLines; i++) {
        const hue = 260 + Math.sin(time * 0.4 + i * 1.5) * 30;
        ctx.strokeStyle = `hsl(${hue}, 100%, 45%)`;
        ctx.globalAlpha = 0.3 + Math.sin(time * 0.5 + i) * 0.15;
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        const startY = (canvas.height / secondaryLines) * i + 100;
        
        ctx.moveTo(-100, startY);
        
        for (let x = 0; x <= canvas.width + 100; x += 40) {
          const waveY = startY + Math.cos((x * 0.004 + time * 0.4 + i * 2) * Math.PI) * 60;
          ctx.lineTo(x, waveY);
        }
        
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  );
};
