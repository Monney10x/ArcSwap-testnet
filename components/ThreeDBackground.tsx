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

      // Main gradient background - dark navy to light cyan
      const mainGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      mainGradient.addColorStop(0, '#0a0e27');
      mainGradient.addColorStop(0.4, '#1a3a52');
      mainGradient.addColorStop(0.7, '#00a8cc');
      mainGradient.addColorStop(1, '#f0f4ff');

      ctx.fillStyle = mainGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw 3D perspective grid/lines
      ctx.strokeStyle = 'rgba(0, 217, 255, 0.15)';
      ctx.lineWidth = 1.5;

      // Vanishing point in center
      const vpX = canvas.width * 0.5;
      const vpY = canvas.height * 0.3;

      // Horizontal perspective lines
      for (let i = 0; i < 15; i++) {
        const y = (canvas.height / 15) * i;
        const perspective = y / canvas.height;

        ctx.beginPath();
        ctx.moveTo(0, y);

        // Left side curve
        const leftX = vpX - canvas.width * 0.5 * (1 - perspective * 0.3);
        ctx.quadraticCurveTo(vpX * 0.3, y, leftX, y);

        ctx.stroke();

        ctx.beginPath();
        // Right side curve
        const rightX = vpX + canvas.width * 0.5 * (1 - perspective * 0.3);
        ctx.quadraticCurveTo(vpX * 1.7, y, rightX, y);

        ctx.stroke();
      }

      // Vertical perspective lines
      ctx.strokeStyle = 'rgba(0, 217, 255, 0.1)';
      for (let i = 0; i < 8; i++) {
        const x = (canvas.width / 8) * i;
        const perspective = (x / canvas.width - 0.5) * 2;

        ctx.beginPath();
        ctx.moveTo(x, 0);

        // Create curved lines toward vanishing point
        ctx.quadraticCurveTo(
          x + perspective * 30 * Math.sin(time),
          canvas.height * 0.5,
          vpX + (x - vpX) * 0.3,
          canvas.height
        );

        ctx.stroke();
      }

      // Glowing horizontal accent lines
      ctx.strokeStyle = 'rgba(0, 217, 255, 0.25)';
      ctx.lineWidth = 2;

      const accentLines = [0.25, 0.5, 0.75];
      accentLines.forEach((position, index) => {
        const y = canvas.height * position;
        const glow = Math.sin(time + index) * 0.15 + 0.25;

        ctx.strokeStyle = `rgba(0, 217, 255, ${glow})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      });

      // Subtle radial glow from center
      const radialGradient = ctx.createRadialGradient(vpX, vpY, 0, vpX, vpY, 800);
      radialGradient.addColorStop(0, 'rgba(0, 217, 255, 0.1)');
      radialGradient.addColorStop(1, 'rgba(0, 217, 255, 0)');

      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle light leak effect
      const lightLeak = ctx.createLinearGradient(canvas.width, 0, canvas.width * 0.5, canvas.height);
      lightLeak.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
      lightLeak.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = lightLeak;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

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
