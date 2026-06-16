'use client';

import React, { useEffect, useRef } from 'react';

export const ThreeDBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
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
      time += 0.0005;

      // Warm dark base - golden brown
      ctx.fillStyle = '#1a0f05';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const vpX = canvas.width * 0.5;
      const vpY = canvas.height * 0.32;

      // Ambient orange glow from upper center
      const topGlow = ctx.createRadialGradient(vpX, vpY * 0.6, 0, vpX, vpY * 0.6, canvas.height * 0.9);
      topGlow.addColorStop(0, 'rgba(255, 165, 0, 0.10)');
      topGlow.addColorStop(0.5, 'rgba(255, 165, 0, 0.03)');
      topGlow.addColorStop(1, 'rgba(255, 165, 0, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Golden accent glow lower-left
      const violetGlow = ctx.createRadialGradient(
        canvas.width * 0.18,
        canvas.height * 0.85,
        0,
        canvas.width * 0.18,
        canvas.height * 0.85,
        canvas.height * 0.7,
      );
      violetGlow.addColorStop(0, 'rgba(217, 119, 6, 0.12)');
      violetGlow.addColorStop(1, 'rgba(217, 119, 6, 0)');
      ctx.fillStyle = violetGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle perspective grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;

      for (let i = 0; i < 16; i++) {
        const y = (canvas.height / 16) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      for (let i = 0; i < 12; i++) {
        const x = (canvas.width / 12) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Glowing horizontal accent lines that gently pulse - warm golden tones
      const accentLines = [0.3, 0.6];
      accentLines.forEach((position, index) => {
        const y = canvas.height * position;
        const glow = Math.sin(time * 4 + index) * 0.04 + 0.06;
        ctx.strokeStyle = `rgba(255, 165, 0, ${glow})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
};
