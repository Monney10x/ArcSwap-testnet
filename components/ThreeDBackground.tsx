'use client';

import React, { useEffect, useRef } from 'react';

export const ThreeDBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to window size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    interface Particle {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      size: number;
      opacity: number;
      hue: number;
    }

    const particles: Particle[] = [];
    const particleCount = 150;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 1000,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        vz: Math.random() * 2,
        size: Math.random() * 2,
        opacity: Math.random() * 0.5 + 0.3,
        hue: Math.random() * 60 + 160 // cyan-blue range
      });
    }

    let animationFrameId: number;
    let time = 0;

    const animate = () => {
      time += 0.01;

      // Clear canvas with dark background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0a0e27');
      gradient.addColorStop(0.5, '#0f1429');
      gradient.addColorStop(1, '#1a2847');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw holographic grid
      drawHolographicGrid(ctx, canvas.width, canvas.height, time);

      // Update and draw particles
      particles.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.z += particle.vz;

        // Wrap around
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
        if (particle.z > 1000) particle.z = 0;

        // Calculate perspective
        const scale = 500 / (500 + particle.z);
        const x = (particle.x - canvas.width / 2) * scale + canvas.width / 2;
        const y = (particle.y - canvas.height / 2) * scale + canvas.height / 2;
        const size = particle.size * scale;

        // Opacity based on depth
        const opacity = particle.opacity * scale;

        // Draw particle with glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 2);
        gradient.addColorStop(0, `hsla(${particle.hue}, 100%, 60%, ${opacity})`);
        gradient.addColorStop(1, `hsla(${particle.hue}, 100%, 60%, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size * 2, 0, Math.PI * 2);
        ctx.fill();

        // Core glow
        ctx.fillStyle = `hsla(${particle.hue}, 100%, 80%, ${opacity * 0.8})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw floating light orbs
      drawFloatingOrbs(ctx, canvas.width, canvas.height, time);

      animationFrameId = requestAnimationFrame(animate);
    };

    const drawHolographicGrid = (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      time: number
    ) => {
      const gridSize = 60;
      const perspective = 0.5;
      const yOffset = Math.sin(time * 0.3) * 10;

      ctx.strokeStyle = `rgba(0, 217, 255, ${0.08 + Math.sin(time) * 0.05})`;
      ctx.lineWidth = 0.5;

      // Vertical lines
      for (let x = -gridSize; x < width + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0 + yOffset);
        ctx.lineTo(x + width * perspective, height + yOffset);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y + yOffset);
        ctx.lineTo(width, y + yOffset);
        ctx.stroke();
      }
    };

    const drawFloatingOrbs = (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      time: number
    ) => {
      const orbs = [
        { x: 0.2, y: 0.3, speed: 0.0003, size: 80, hue: 180 },
        { x: 0.8, y: 0.7, speed: 0.0002, size: 100, hue: 200 },
        { x: 0.5, y: 0.5, speed: 0.00025, size: 120, hue: 220 },
      ];

      orbs.forEach((orb) => {
        const x = width * orb.x + Math.sin(time * orb.speed) * 150;
        const y = height * orb.y + Math.cos(time * orb.speed * 0.7) * 150;

        // Large glow
        const largeGlow = ctx.createRadialGradient(x, y, 0, x, y, orb.size);
        largeGlow.addColorStop(0, `hsla(${orb.hue}, 100%, 60%, ${0.15 + Math.sin(time * 0.002) * 0.05})`);
        largeGlow.addColorStop(1, 'hsla(200, 100%, 60%, 0)');
        ctx.fillStyle = largeGlow;
        ctx.fillRect(x - orb.size, y - orb.size, orb.size * 2, orb.size * 2);

        // Medium glow
        const mediumGlow = ctx.createRadialGradient(x, y, 0, x, y, orb.size * 0.6);
        mediumGlow.addColorStop(0, `hsla(${orb.hue}, 100%, 70%, ${0.25 + Math.sin(time * 0.003) * 0.1})`);
        mediumGlow.addColorStop(1, 'hsla(200, 100%, 60%, 0)');
        ctx.fillStyle = mediumGlow;
        ctx.beginPath();
        ctx.arc(x, y, orb.size * 0.6, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = `hsla(${orb.hue}, 100%, 90%, ${0.6 + Math.sin(time * 0.004) * 0.2})`;
        ctx.beginPath();
        ctx.arc(x, y, orb.size * 0.2, 0, Math.PI * 2);
        ctx.fill();
      });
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
      className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none"
      style={{ display: 'block' }}
    />
  );
};
