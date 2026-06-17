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
      time += 0.015;

      // Premium gradient background - warm cinematic
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#2d1810');
      gradient.addColorStop(0.3, '#3d2415');
      gradient.addColorStop(0.5, '#2a1408');
      gradient.addColorStop(0.7, '#4a2820');
      gradient.addColorStop(1, '#1a0f08');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Large glowing cloud layers
      ctx.globalAlpha = 0.3;
      for (let i = 0; i < 5; i++) {
        const cloudX = (canvas.width * 0.2 * i) + Math.sin(time * 0.05 + i) * 200;
        const cloudY = canvas.height * 0.3 + Math.cos(time * 0.03 + i) * 150;
        const size = 400 + Math.sin(time * 0.04 + i) * 100;

        const grad = ctx.createRadialGradient(cloudX, cloudY, 0, cloudX, cloudY, size);
        grad.addColorStop(0, 'rgba(255, 160, 50, 0.4)');
        grad.addColorStop(0.4, 'rgba(255, 100, 30, 0.2)');
        grad.addColorStop(1, 'rgba(255, 80, 20, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(cloudX - size, cloudY - size, size * 2, size * 2);
      }

      // Animated flowing waves - primary
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      for (let wave = 0; wave < 8; wave++) {
        const hue = 25 + Math.sin(time * 0.2 + wave * 0.5) * 20;
        const lightness = 50 + Math.sin(time * 0.15 + wave) * 15;
        ctx.strokeStyle = `hsl(${hue}, 85%, ${lightness}%)`;
        ctx.globalAlpha = 0.6 + Math.sin(time * 0.25 + wave * 0.4) * 0.3;

        ctx.beginPath();
        const baseY = (canvas.height / 8) * wave;
        const amplitude = 180 + Math.sin(time * 0.1 + wave) * 100;

        ctx.moveTo(-50, baseY);
        
        for (let x = 0; x <= canvas.width + 100; x += 35) {
          const y = baseY + 
                    Math.sin((x * 0.005 + time * 0.3 + wave * 0.6) * Math.PI) * amplitude +
                    Math.cos((x * 0.002 + time * 0.2 + wave) * Math.PI) * 80;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Secondary wave layers for depth
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = 0.4;
      
      for (let wave = 0; wave < 6; wave++) {
        const hue = 35 + Math.cos(time * 0.25 + wave * 0.8) * 25;
        ctx.strokeStyle = `hsl(${hue}, 80%, 45%)`;

        ctx.beginPath();
        const baseY = (canvas.height / 6) * wave + 100;
        const amplitude = 120 + Math.cos(time * 0.12 + wave) * 70;

        ctx.moveTo(-50, baseY);
        
        for (let x = 0; x <= canvas.width + 100; x += 40) {
          const y = baseY + 
                    Math.cos((x * 0.004 + time * 0.35 + wave * 0.7) * Math.PI) * amplitude +
                    Math.sin((x * 0.0015 + time * 0.25 + wave * 0.5) * Math.PI) * 60;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Tertiary fine detail waves
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.25;
      
      for (let wave = 0; wave < 10; wave++) {
        ctx.strokeStyle = `hsl(${30 + wave * 3}, 75%, ${55 - wave * 2}%)`;

        ctx.beginPath();
        const baseY = (canvas.height / 10) * wave;
        const amplitude = 80 + Math.sin(time * 0.08 + wave * 0.5) * 50;

        ctx.moveTo(-50, baseY);
        
        for (let x = 0; x <= canvas.width + 100; x += 50) {
          const y = baseY + 
                    Math.sin((x * 0.0035 + time * 0.28 + wave * 0.3) * Math.PI) * amplitude;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Glow effect spots
      ctx.globalAlpha = 0.15;
      for (let i = 0; i < 4; i++) {
        const spotX = canvas.width * (0.2 + i * 0.25) + Math.sin(time * 0.06 + i) * 150;
        const spotY = canvas.height * 0.4 + Math.cos(time * 0.04 + i) * 200;
        
        const glowGrad = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, 500);
        glowGrad.addColorStop(0, 'rgba(255, 150, 30, 0.3)');
        glowGrad.addColorStop(1, 'rgba(255, 100, 0, 0)');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(spotX - 500, spotY - 500, 1000, 1000);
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
