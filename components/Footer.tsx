'use client';

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-6 py-3 border-t border-border/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Left side - Brand info */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <h3 className="text-sm font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              ArcSwap
            </h3>
          </div>

          {/* Center - Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://x.com/Moneyz0x"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-3 py-1.5 bg-gradient-to-r from-cyan-500 via-cyan-500 to-violet-500 text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/70 text-xs flex items-center gap-1"
            >
              <span>𝕏</span>
              <span>@Moneyz0x</span>
            </a>
          </div>

          {/* Right side - Stats */}
          <div className="text-right">
            <p className="text-xs text-cyan-400/60">
              © 2026 ArcSwap
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
