'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';

export const ThreeDBackground: React.FC = () => {
  const { theme } = useTheme();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(theme === 'dark');
  }, [theme]);

  const darkGradient = 'radial-gradient(circle at 50% 35%, #FFE699 0%, #FFD966 5%, #FFC966 10%, #FF8800 20%, #CC5500 35%, #663300 55%, #221100 80%, #000000 100%)';
  const lightGradient = 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 25%, #bbf7d0 50%, #86efac 75%, #4ade80 100%)';

  return (
    <div 
      className="fixed inset-0 w-full h-full overflow-hidden -z-50 transition-all duration-500"
      style={{ 
        background: isDark ? darkGradient : lightGradient,
        pointerEvents: 'none'
      }}
    >
      {/* Particle stars */}
      {[...Array(100)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${1 + Math.random() * 4}px`,
            height: `${1 + Math.random() * 4}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: isDark 
              ? `rgba(255, ${200 + Math.random() * 55}, ${100 + Math.random() * 100}, ${0.5 + Math.random() * 0.3})`
              : `rgba(16, ${185 + Math.random() * 40}, ${129 + Math.random() * 40}, ${0.3 + Math.random() * 0.2})`,
            boxShadow: isDark
              ? `0 0 ${4 + Math.random() * 10}px rgba(255, 180, 100, 0.6)`
              : `0 0 ${3 + Math.random() * 6}px rgba(16, 185, 129, 0.4)`,
            animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};
