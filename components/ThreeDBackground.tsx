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

    // Particle system for large smoke clouds
    interface SmokeParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      size: number;
      life: number;
      maxLife: number;
    }

    // Ember particles for floating sparks
    interface EmberParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      brightness: number;
      size: number;
      life: number;
      maxLife: number;
      rotation: number;
      rotationSpeed: number;
    }

    const particles: SmokeParticle[] = [];
    const embers: EmberParticle[] = [];

    const createSmokeParticle = () => {
      const x = Math.random() * canvas.width;
      const y = canvas.height + 50;
      const size = 100 + Math.random() * 250;
      
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.12 - Math.random() * 0.18,
        alpha: 0.2 + Math.random() * 0.12,
        size,
        life: 0,
        maxLife: 700 + Math.random() * 400,
      });
    };

    const createEmber = () => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 50 + Math.random() * 200;
      const x = canvas.width * 0.5 + Math.cos(angle) * distance;
      const y = canvas.height * 0.3 + Math.sin(angle) * distance;

      embers.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.3 - 0.1,
        brightness: 0.6 + Math.random() * 0.4,
        size: 1.5 + Math.random() * 3,
        life: 0,
        maxLife: 200 + Math.random() * 300,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
      });
    };

    const animate = () => {
      time += 0.0005;

      // Base warm dark background
      ctx.fillStyle = '#120600';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const vpX = canvas.width * 0.5;
      const vpY = canvas.height * 0.35;

      // Layer 1: Deep atmospheric base fog
      const baseGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      const baseAlpha = 0.15 + Math.sin(time * 0.6) * 0.04;
      baseGradient.addColorStop(0, `rgba(255, 165, 0, ${baseAlpha * 0.3})`);
      baseGradient.addColorStop(0.5, `rgba(217, 119, 6, ${baseAlpha * 0.5})`);
      baseGradient.addColorStop(1, `rgba(180, 83, 9, ${baseAlpha * 0.2})`);
      ctx.fillStyle = baseGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Layer 2: Primary moving glow (large, slow)
      const primaryX = vpX + Math.sin(time * 0.5) * canvas.width * 0.15;
      const primaryY = vpY * 0.5 + Math.cos(time * 0.45) * 60;
      const primaryGlow = ctx.createRadialGradient(primaryX, primaryY, 0, primaryX, primaryY, canvas.height * 0.95);
      const primaryAlpha = 0.14 + Math.sin(time * 0.9) * 0.06;
      primaryGlow.addColorStop(0, `rgba(255, 165, 0, ${primaryAlpha})`);
      primaryGlow.addColorStop(0.35, `rgba(255, 140, 0, ${primaryAlpha * 0.6})`);
      primaryGlow.addColorStop(0.7, `rgba(255, 140, 0, ${primaryAlpha * 0.2})`);
      primaryGlow.addColorStop(1, `rgba(255, 140, 0, 0)`);
      ctx.fillStyle = primaryGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Layer 3: Secondary warm glow (left side, pulsing)
      const secondaryX = canvas.width * (0.2 + Math.sin(time * 0.35) * 0.15);
      const secondaryY = canvas.height * (0.7 + Math.cos(time * 0.4) * 0.2);
      const secondaryGlow = ctx.createRadialGradient(secondaryX, secondaryY, 0, secondaryX, secondaryY, canvas.height * 0.75);
      const secondaryAlpha = 0.16 + Math.sin(time * 1.1 + 1.5) * 0.07;
      secondaryGlow.addColorStop(0, `rgba(217, 119, 6, ${secondaryAlpha})`);
      secondaryGlow.addColorStop(0.4, `rgba(217, 119, 6, ${secondaryAlpha * 0.45})`);
      secondaryGlow.addColorStop(1, `rgba(217, 119, 6, 0)`);
      ctx.fillStyle = secondaryGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Layer 4: Tertiary accent glow (right side, slow drift)
      const tertiaryX = canvas.width * (0.75 + Math.sin(time * 0.3) * 0.12);
      const tertiaryY = canvas.height * (0.65 + Math.cos(time * 0.35) * 0.15);
      const tertiaryGlow = ctx.createRadialGradient(tertiaryX, tertiaryY, 0, tertiaryX, tertiaryY, canvas.height * 0.8);
      const tertiaryAlpha = 0.12 + Math.sin(time * 0.75 + 2.5) * 0.05;
      tertiaryGlow.addColorStop(0, `rgba(255, 140, 0, ${tertiaryAlpha})`);
      tertiaryGlow.addColorStop(0.5, `rgba(255, 140, 0, ${tertiaryAlpha * 0.3})`);
      tertiaryGlow.addColorStop(1, `rgba(255, 140, 0, 0)`);
      ctx.fillStyle = tertiaryGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Layer 5: Center golden ambient glow
      const ambientGlow = ctx.createRadialGradient(vpX, vpY, 0, vpX, vpY, canvas.height * 1.2);
      const ambientAlpha = 0.08 + Math.sin(time * 0.7) * 0.03;
      ambientGlow.addColorStop(0, `rgba(255, 200, 100, ${ambientAlpha})`);
      ambientGlow.addColorStop(0.6, `rgba(255, 165, 0, ${ambientAlpha * 0.4})`);
      ambientGlow.addColorStop(1, `rgba(255, 140, 0, 0)`);
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Layer 6: Animated light rays (cinematic streaks)
      const rayCount = 7;
      for (let i = 0; i < rayCount; i++) {
        const rayAngle = (time * 0.15 + (i / rayCount) * Math.PI * 2) % (Math.PI * 2);
        const rayDistance = canvas.width * 0.45;
        const rayX = vpX + Math.cos(rayAngle) * rayDistance;
        const rayY = vpY + Math.sin(rayAngle) * rayDistance * 0.6;
        
        const rayGradient = ctx.createLinearGradient(vpX, vpY, rayX, rayY);
        const rayAlpha = (Math.sin(time * 1.2 + i * 0.5) * 0.5 + 0.5) * 0.1;
        rayGradient.addColorStop(0, `rgba(255, 220, 120, ${rayAlpha * 1.3})`);
        rayGradient.addColorStop(0.4, `rgba(255, 180, 80, ${rayAlpha})`);
        rayGradient.addColorStop(1, `rgba(255, 140, 0, 0)`);
        
        ctx.fillStyle = rayGradient;
        ctx.beginPath();
        ctx.moveTo(vpX, vpY);
        ctx.lineTo(rayX, rayY);
        ctx.lineTo(rayX - 80, rayY - 80);
        ctx.closePath();
        ctx.fill();
      }

      // Layer 7: Horizontal animated fog bands (slow wave motion)
      for (let bandIdx = 0; bandIdx < 5; bandIdx++) {
        const bandY = (canvas.height / 6) * (bandIdx + 1);
        const bandWave = Math.sin(time * 0.4 + bandIdx * 0.6) * 5;
        const bandWave2 = Math.cos(time * 0.3 + bandIdx * 0.7) * 3;
        
        const bandGradient = ctx.createLinearGradient(0, bandY + bandWave, canvas.width, bandY + bandWave);
        const bandAlpha = (0.06 + Math.sin(time * 0.6 + bandIdx * 0.3) * 0.03);
        
        bandGradient.addColorStop(0, `rgba(255, 165, 0, 0)`);
        bandGradient.addColorStop(0.5, `rgba(255, 165, 0, ${bandAlpha})`);
        bandGradient.addColorStop(1, `rgba(255, 165, 0, 0)`);
        
        ctx.fillStyle = bandGradient;
        ctx.fillRect(0, bandY - 60 + bandWave + bandWave2, canvas.width, 120);
      }

      // Layer 8: Large slow-moving smoke particles (most visible element)
      if (Math.random() < 0.06) {
        createSmokeParticle();
      }

      // Render particles with soft blending
      particles.forEach((particle, idx) => {
        particle.life++;
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Subtle wind drift
        particle.vx += Math.sin(time * 0.4 + particle.x * 0.0008) * 0.008;
        particle.vy *= 0.996;

        const progress = particle.life / particle.maxLife;
        const easeOut = Math.pow(1 - progress, 1.8);
        const currentAlpha = particle.alpha * easeOut;
        const currentSize = particle.size * (0.5 + progress * 0.6);

        // Draw smoke with soft edges
        const particleGradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          currentSize
        );
        particleGradient.addColorStop(0, `rgba(255, 165, 0, ${currentAlpha * 0.3})`);
        particleGradient.addColorStop(0.6, `rgba(217, 119, 6, ${currentAlpha * 0.15})`);
        particleGradient.addColorStop(1, `rgba(255, 140, 0, 0)`);

        ctx.fillStyle = particleGradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, currentSize, 0, Math.PI * 2);
        ctx.fill();

        if (particle.life > particle.maxLife) {
          particles.splice(idx, 1);
        }
      });

      // Layer 9: Floating ember sparks (cinematic bokeh effect)
      if (Math.random() < 0.04) {
        createEmber();
      }

      embers.forEach((ember, idx) => {
        ember.life++;
        ember.x += ember.vx;
        ember.y += ember.vy;
        ember.rotation += ember.rotationSpeed;
        ember.vy -= 0.02; // Slight upward drift

        const progress = ember.life / ember.maxLife;
        const brightness = ember.brightness * Math.cos(progress * Math.PI);
        const currentSize = ember.size * (0.5 + Math.sin(progress * Math.PI) * 0.5);

        ctx.save();
        ctx.translate(ember.x, ember.y);
        ctx.rotate(ember.rotation);

        // Bright ember core
        const emberGradient = ctx.createRadialGradient(0, 0, 0, 0, currentSize * 2);
        emberGradient.addColorStop(0, `rgba(255, 200, 100, ${brightness * 0.8})`);
        emberGradient.addColorStop(0.5, `rgba(255, 140, 0, ${brightness * 0.4})`);
        emberGradient.addColorStop(1, `rgba(255, 100, 0, 0)`);

        ctx.fillStyle = emberGradient;
        ctx.beginPath();
        ctx.arc(0, 0, currentSize * 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Glow halo
        ctx.strokeStyle = `rgba(255, 165, 0, ${brightness * 0.3})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, currentSize * 2.5, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();

        if (ember.life > ember.maxLife) {
          embers.splice(idx, 1);
        }
      });

      // Layer 10: Pulsing energy rings (expanding waves from center)
      const ringCount = 3;
      for (let ringIdx = 0; ringIdx < ringCount; ringIdx++) {
        const ringPhase = (time * 1.2 + ringIdx * 2) % 10;
        const ringRadius = (ringPhase / 10) * canvas.height * 1.2;
        const ringAlpha = (1 - ringPhase / 10) * 0.08;

        ctx.strokeStyle = `rgba(255, 165, 0, ${ringAlpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(vpX, vpY, ringRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Layer 11: Very subtle animated noise texture overlay
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.008)';
      ctx.lineWidth = 0.3;
      
      for (let i = 0; i < 6; i++) {
        const noiseY = (canvas.height / 7) * (i + 1);
        const waveY = Math.sin(time * 0.25 + i * 0.5) * 6;
        ctx.beginPath();
        ctx.moveTo(0, noiseY + waveY);
        
        for (let x = 0; x < canvas.width; x += 50) {
          const noiseVal = Math.sin((x * 0.003 + time * 0.5 + i) * Math.PI) * 3;
          ctx.lineTo(x, noiseY + waveY + noiseVal);
        }
        ctx.stroke();
      }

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
