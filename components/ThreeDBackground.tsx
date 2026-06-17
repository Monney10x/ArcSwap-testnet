'use client';

import React, { useEffect, useRef } from 'react';

export const ThreeDBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Set to full HD resolution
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

      // Dark warm brown gradient background
      const gradientBg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradientBg.addColorStop(0, '#1a0f05');
      gradientBg.addColorStop(0.5, '#2d1f15');
      gradientBg.addColorStop(1, '#0f0008');
      ctx.fillStyle = gradientBg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw animated 3D-like flowing shapes
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Outer flowing wave layers
      for (let i = 0; i < 12; i++) {
        const hue = 30 + Math.sin(time * 0.3 + i) * 15;
        const saturation = 80 + Math.cos(time * 0.4 + i) * 20;
        const lightness = 45 + Math.sin(time * 0.2 + i) * 15;
        ctx.strokeStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
        ctx.globalAlpha = 0.5 + Math.sin(time * 0.35 + i * 0.3) * 0.25;

        ctx.beginPath();
        const startY = (canvas.height / 12) * i;
        const offsetAmount = 150 + Math.sin(time * 0.4 + i) * 80;
        
        ctx.moveTo(-100, startY);
        
        for (let x = 0; x <= canvas.width + 100; x += 40) {
          const waveY = startY + Math.sin((x * 0.004 + time * 0.25 + i * 0.5) * Math.PI) * offsetAmount;
          ctx.lineTo(x, waveY);
        }
        
        ctx.stroke();
      }

      // Glowing cloud-like particles
      ctx.globalAlpha = 0.15;
      for (let i = 0; i < 6; i++) {
        const cloudY = (canvas.height / 6) * i + Math.sin(time * 0.15 + i) * 100;
        const cloudX = (canvas.width / 6) * i + Math.cos(time * 0.1 + i) * 150;
        
        const gradient = ctx.createRadialGradient(cloudX, cloudY, 0, cloudX, cloudY, 300);
        gradient.addColorStop(0, 'rgba(255, 180, 0, 0.3)');
        gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(cloudX - 300, cloudY - 300, 600, 600);
      }

      // Secondary lighter waves
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const hue = 40 + Math.cos(time * 0.35 + i * 1.2) * 20;
        ctx.strokeStyle = `hsl(${hue}, 90%, 55%)`;
        
        ctx.beginPath();
        const startY = (canvas.height / 8) * i + 50;
        
        ctx.moveTo(-100, startY);
        
        for (let x = 0; x <= canvas.width + 100; x += 50) {
          const waveY = startY + Math.cos((x * 0.003 + time * 0.3 + i * 0.7) * Math.PI) * 100;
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
