'use client';

import React, { useEffect, useRef } from 'react';

export const ThreeDBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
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
      time += 0.008;

      // Base dark background
      ctx.fillStyle = '#0a0604';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Main radial glow - bright center
      const mainGlow = ctx.createRadialGradient(
        canvas.width / 2, canvas.height * 0.45, 0,
        canvas.width / 2, canvas.height * 0.45, Math.max(canvas.width, canvas.height) * 1.2
      );
      mainGlow.addColorStop(0, 'rgba(255, 220, 100, 0.9)');
      mainGlow.addColorStop(0.1, 'rgba(255, 200, 80, 0.8)');
      mainGlow.addColorStop(0.2, 'rgba(255, 160, 60, 0.6)');
      mainGlow.addColorStop(0.35, 'rgba(255, 120, 40, 0.4)');
      mainGlow.addColorStop(0.5, 'rgba(200, 80, 30, 0.2)');
      mainGlow.addColorStop(0.75, 'rgba(100, 40, 10, 0.1)');
      mainGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = mainGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animated volumetric clouds
      ctx.globalAlpha = 0.35;
      for (let i = 0; i < 10; i++) {
        const cloudX = canvas.width / 2 + Math.sin(time * 0.02 + i * 0.6) * canvas.width * 0.35;
        const cloudY = canvas.height * 0.35 + Math.cos(time * 0.018 + i * 0.5) * canvas.height * 0.35;
        const size = 450 + Math.sin(time * 0.012 + i) * 180;

        const cloudGrad = ctx.createRadialGradient(cloudX, cloudY, 0, cloudX, cloudY, size);
        cloudGrad.addColorStop(0, `rgba(255, ${200 - i * 5}, ${100 - i * 3}, 0.7)`);
        cloudGrad.addColorStop(0.25, `rgba(255, ${160 - i * 4}, ${60 - i * 2}, 0.4)`);
        cloudGrad.addColorStop(0.5, `rgba(230, ${120 - i * 3}, ${40 - i}, 0.2)`);
        cloudGrad.addColorStop(0.75, `rgba(180, ${80 - i * 2}, ${20}, 0.08)`);
        cloudGrad.addColorStop(1, 'rgba(100, 40, 10, 0)');
        ctx.fillStyle = cloudGrad;
        ctx.fillRect(cloudX - size, cloudY - size, size * 2, size * 2);
      }

      // God rays - volumetric light
      ctx.globalAlpha = 0.06;
      for (let ray = 0; ray < 20; ray++) {
        const angle = (ray / 20) * Math.PI * 2 + time * 0.02;
        const rayGrad = ctx.createLinearGradient(
          canvas.width / 2, canvas.height * 0.45,
          canvas.width / 2 + Math.cos(angle) * canvas.width * 1.2,
          canvas.height * 0.45 + Math.sin(angle) * canvas.height * 1.2
        );
        rayGrad.addColorStop(0, 'rgba(255, 180, 50, 0.6)');
        rayGrad.addColorStop(0.3, 'rgba(255, 140, 30, 0.3)');
        rayGrad.addColorStop(1, 'rgba(255, 100, 0, 0)');
        ctx.fillStyle = rayGrad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Bright particles/stars
      ctx.globalAlpha = 0.7;
      for (let i = 0; i < 80; i++) {
        const seed = i * 157.234;
        const px = (Math.sin(seed) * 0.5 + 0.5) * canvas.width;
        const py = (Math.cos(seed * 0.8) * 0.5 + 0.5) * canvas.height;
        const pulsate = 2.5 + Math.sin(time * 0.12 + seed) * 2;
        
        const starGrad = ctx.createRadialGradient(px, py, 0, px, py, pulsate * 4);
        starGrad.addColorStop(0, 'rgba(255, 230, 150, 0.9)');
        starGrad.addColorStop(0.5, 'rgba(255, 180, 80, 0.4)');
        starGrad.addColorStop(1, 'rgba(255, 150, 50, 0)');
        ctx.fillStyle = starGrad;
        ctx.beginPath();
        ctx.arc(px, py, pulsate * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Atmospheric haze layers
      ctx.globalAlpha = 0.08;
      for (let i = 0; i < 6; i++) {
        const hazeX = canvas.width * (i / 6);
        const hazeGrad = ctx.createRadialGradient(
          hazeX, canvas.height * 0.45, 0,
          hazeX, canvas.height * 0.45, canvas.width * 0.6
        );
        hazeGrad.addColorStop(0, 'rgba(255, 200, 100, 0.4)');
        hazeGrad.addColorStop(0.5, 'rgba(255, 150, 50, 0.15)');
        hazeGrad.addColorStop(1, 'rgba(255, 100, 0, 0)');
        ctx.fillStyle = hazeGrad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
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
