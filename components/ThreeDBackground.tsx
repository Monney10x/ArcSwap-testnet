'use client';

import React, { useEffect, useRef } from 'react';

// Simplex noise implementation for organic animations
const perlinNoise = (() => {
  const p = [151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194, 233, 7, 225, 140, 36, 103, 30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190, 6, 148, 247, 120, 234, 75, 0, 26, 197, 62, 94, 252, 219, 203, 117, 35, 11, 32, 57, 177, 33, 88, 237, 149, 56, 87, 174, 20, 125, 136, 171, 168, 68, 175, 74, 165, 71, 134, 139, 48, 27, 166, 102, 143, 54, 65, 25, 63, 161, 1, 215, 104, 142, 212, 124, 165, 82, 180, 36, 89, 130, 149, 138, 115, 239, 130, 189, 17, 58, 87, 244, 20, 113, 95, 130, 140, 2, 113, 98, 16, 4, 33, 46, 137, 13, 65, 27, 39, 97, 76, 73, 20, 37, 102, 72, 3, 246, 14, 97, 53, 87, 185, 134, 193, 29, 158, 225, 248, 152, 17, 105, 217, 142, 148, 155, 30, 135, 233, 206, 85, 40, 223, 140, 161, 137, 13, 191, 230, 66, 104, 153, 167, 51, 0, 65, 153, 33, 23, 5, 165, 1, 165, 142, 1, 6, 143, 92, 200, 16, 4, 33, 46, 200, 206, 86, 40, 123, 140, 60, 137, 13, 201, 202, 112, 45, 51, 233, 79, 220, 135, 161, 137, 13, 191, 230, 66, 104, 153, 167, 51, 0, 65, 153, 33, 23, 5, 165, 1, 165, 142, 1, 6, 143, 92, 200, 16, 4, 33, 46, 200, 206, 86, 40, 123, 140, 60, 137, 13, 201, 202, 112, 45, 51];
  const perm = [...p, ...p];
  
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (t: number, a: number, b: number) => a + t * (b - a);
  const grad = (hash: number, x: number) => {
    const h = hash & 15;
    const u = h < 8 ? x : -x;
    return u;
  };
  
  return (x: number) => {
    const xi = Math.floor(x) & 255;
    const xf = x - Math.floor(x);
    const u = fade(xf);
    const a = perm[xi];
    const b = perm[xi + 1];
    return lerp(u, grad(a, xf), grad(b, xf - 1));
  };
})();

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

    // Particle system for smoke/fog
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      size: number;
      life: number;
      maxLife: number;
    }

    const particles: Particle[] = [];
    
    const createSmokeParticle = () => {
      const x = Math.random() * canvas.width;
      const y = canvas.height + 20;
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -0.3 - Math.random() * 0.4,
        alpha: 0.3 + Math.random() * 0.2,
        size: 60 + Math.random() * 100,
        life: 0,
        maxLife: 400 + Math.random() * 200,
      });
    };

    const animate = () => {
      time += 0.0005;

      // Base color
      ctx.fillStyle = '#1a0f05';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const vpX = canvas.width * 0.5;
      const vpY = canvas.height * 0.32;

      // Animated fog layer 1 - using noise
      const fogGradient1 = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      const fog1Alpha = 0.08 + Math.sin(time * 1.2) * 0.03;
      fogGradient1.addColorStop(0, `rgba(255, 165, 0, ${fog1Alpha})`);
      fogGradient1.addColorStop(0.5, `rgba(217, 119, 6, ${fog1Alpha * 0.6})`);
      fogGradient1.addColorStop(1, `rgba(180, 83, 9, 0)`);
      ctx.fillStyle = fogGradient1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animated primary glow
      const topGlow = ctx.createRadialGradient(vpX, vpY * 0.6 + Math.sin(time * 0.8) * 30, 0, vpX, vpY * 0.6, canvas.height * 0.9);
      const primaryGlowAlpha = 0.10 + Math.sin(time * 1.5) * 0.04;
      topGlow.addColorStop(0, `rgba(255, 165, 0, ${primaryGlowAlpha})`);
      topGlow.addColorStop(0.5, `rgba(255, 165, 0, ${primaryGlowAlpha * 0.4})`);
      topGlow.addColorStop(1, `rgba(255, 165, 0, 0)`);
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animated secondary glow
      const secondaryX = canvas.width * (0.18 + Math.sin(time * 0.6) * 0.08);
      const secondaryY = canvas.height * (0.85 + Math.cos(time * 0.7) * 0.1);
      const violetGlow = ctx.createRadialGradient(secondaryX, secondaryY, 0, secondaryX, secondaryY, canvas.height * 0.7);
      const secondaryGlowAlpha = 0.12 + Math.sin(time * 1.8) * 0.05;
      violetGlow.addColorStop(0, `rgba(217, 119, 6, ${secondaryGlowAlpha})`);
      violetGlow.addColorStop(1, `rgba(217, 119, 6, 0)`);
      ctx.fillStyle = violetGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animated light rays
      const rayCount = 5;
      for (let i = 0; i < rayCount; i++) {
        const rayAngle = (time * 0.3 + (i / rayCount) * Math.PI * 2) % (Math.PI * 2);
        const rayX = vpX + Math.cos(rayAngle) * canvas.width * 0.3;
        const rayY = vpY + Math.sin(rayAngle) * canvas.height * 0.2;
        
        const rayGradient = ctx.createLinearGradient(vpX, vpY, rayX, rayY);
        const rayAlpha = (Math.sin(time * 2 + i) * 0.5 + 0.5) * 0.06;
        rayGradient.addColorStop(0, `rgba(255, 200, 100, ${rayAlpha})`);
        rayGradient.addColorStop(1, `rgba(255, 165, 0, 0)`);
        
        ctx.fillStyle = rayGradient;
        ctx.beginPath();
        ctx.moveTo(vpX, vpY);
        ctx.lineTo(rayX, rayY);
        ctx.lineTo(rayX - 50, rayY - 50);
        ctx.closePath();
        ctx.fill();
      }

      // Subtle animated grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;

      for (let i = 0; i < 16; i++) {
        const yOffset = Math.sin(time * 0.5 + i * 0.3) * 2;
        const y = (canvas.height / 16) * i + yOffset;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      for (let i = 0; i < 12; i++) {
        const xOffset = Math.cos(time * 0.4 + i * 0.4) * 2;
        const x = (canvas.width / 12) * i + xOffset;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Animated accent lines with more dynamic motion
      const accentLines = [0.25, 0.5, 0.75];
      accentLines.forEach((position, index) => {
        const y = canvas.height * position;
        const glow = Math.sin(time * (4 + index * 0.5) + index) * 0.06 + 0.08;
        const waveOffset = Math.sin(time * 1.2 + index * 2) * 5;
        
        ctx.strokeStyle = `rgba(255, 165, 0, ${glow})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, y + waveOffset);
        
        for (let x = 0; x < canvas.width; x += 20) {
          const noiseVal = Math.sin((x * 0.005 + time * 0.8) * Math.PI) * 3;
          ctx.lineTo(x, y + waveOffset + noiseVal);
        }
        ctx.stroke();
      });

      // Smoke/fog particle system
      if (Math.random() < 0.15) {
        createSmokeParticle();
      }

      particles.forEach((particle, idx) => {
        particle.life++;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy *= 0.98;
        particle.vx += (Math.random() - 0.5) * 0.05;

        const progress = particle.life / particle.maxLife;
        const currentAlpha = particle.alpha * (1 - progress * progress);

        ctx.fillStyle = `rgba(255, 165, 0, ${currentAlpha * 0.15})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * (0.5 + progress * 0.3), 0, Math.PI * 2);
        ctx.fill();

        if (particle.life > particle.maxLife) {
          particles.splice(idx, 1);
        }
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
