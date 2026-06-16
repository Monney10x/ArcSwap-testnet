'use client';

import React, { useState } from 'react';
import { SwapTokens } from './SwapTokens';
import { SendUSDC } from './TokenSwap';

export const SwapPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'swap' | 'send'>('swap');

  return (
    <div className="space-y-6">
      {/* Compact Hero - 40-50vh max */}
      <div className="min-h-[40vh] max-h-[50vh] flex flex-col justify-center">
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient text-balance leading-tight">
            Welcome to ArcSwap
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            Trade and transfer tokens securely on Arc Testnet.
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="inline-flex items-center gap-1 p-1 rounded-xl glass-panel">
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

      {/* Full-width Swap Card */}
      <div className="max-w-2xl">
        {activeTab === 'swap' && <SwapTokens />}
        {activeTab === 'send' && <SendUSDC />}
      </div>
    </div>
  );
};
