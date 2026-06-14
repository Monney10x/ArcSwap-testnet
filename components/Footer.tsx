'use client';

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-12 py-8 border-t border-border/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left side - Brand info */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <h3 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              ArcSwap
            </h3>
            <p className="text-sm text-muted-foreground">
              Decentralized token swap on Arc Testnet
            </p>
          </div>

          {/* Center - Links */}
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <a
              href="https://x.com/Moneyz0x"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-6 py-3 bg-gradient-to-r from-cyan-500 via-cyan-500 to-violet-500 text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/70 hover:scale-105 flex items-center gap-2"
            >
              <span className="text-lg">𝕏</span>
              <span>@Moneyz0x</span>
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 opacity-0 group-hover:opacity-20 blur-lg transition-opacity"></span>
            </a>

            <a
              href="https://x.com/Moneyz0x"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium underline-offset-2 hover:underline"
            >
              Follow Creator
            </a>
          </div>

          {/* Right side - Stats */}
          <div className="text-center md:text-right">
            <p className="text-xs text-muted-foreground mb-2">
              Built with ❤️ on Arc Testnet
            </p>
            <p className="text-xs text-cyan-400/60">
              © 2026 ArcSwap. All rights reserved.
            </p>
          </div>
        </div>

        {/* Bottom divider with glow */}
        <div className="mt-6 pt-6 border-t border-cyan-500/10 flex justify-center">
          <p className="text-xs text-muted-foreground/50">
            Powered by Arc Network
          </p>
        </div>
      </div>
    </footer>
  );
};
