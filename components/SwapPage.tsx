'use client';

import React, { useState } from 'react';
import { SwapTokens } from './SwapTokens';
import { SendUSDC } from './TokenSwap';

export const SwapPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'swap' | 'send'>('swap');

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient mb-3 text-balance">
          Welcome to ArcSwap
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed text-pretty">
          Trade, earn, and explore the future of decentralized finance. Fast, secure, and transparent token swapping.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="inline-flex items-center gap-1 mb-8 p-1 rounded-xl glass-panel">
        <button
          onClick={() => setActiveTab('swap')}
          className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
            activeTab === 'swap'
              ? 'bg-primary text-primary-foreground shadow-[0_4px_16px_-6px_rgba(0,229,255,0.6)]'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Swap Tokens
        </button>
        <button
          onClick={() => setActiveTab('send')}
          className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
            activeTab === 'send'
              ? 'bg-primary text-primary-foreground shadow-[0_4px_16px_-6px_rgba(0,229,255,0.6)]'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Send USDC
        </button>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {activeTab === 'swap' && <SwapTokens />}
          {activeTab === 'send' && <SendUSDC />}
        </div>
        <div>
          <div className="glass-card rounded-2xl p-6 sticky top-28">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
              <h3 className="font-semibold text-foreground">Quick Stats</h3>
            </div>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">24h Volume</span>
                <span className="text-foreground font-semibold">$2.3M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total TVL</span>
                <span className="text-foreground font-semibold">$45.2M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Swap Fee</span>
                <span className="text-foreground font-semibold">0.25%</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-border">
                <span className="text-muted-foreground">Supported Tokens</span>
                <span className="text-foreground font-semibold text-right">ARC, USDC, USDT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
