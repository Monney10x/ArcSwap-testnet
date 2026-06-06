'use client';

import React, { useState } from 'react';
import { SwapTokens } from './SwapTokens';
import { SendUSDC } from './TokenSwap';

export const SwapPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'swap' | 'send'>('swap');

  return (
    <div>
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-2">Welcome to ArcSwap</h1>
        <p className="text-lg text-muted-foreground">
          Trade, earn, and explore the future of decentralized finance. Fast, secure, and transparent token swapping.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-8 border-b border-border">
        <button
          onClick={() => setActiveTab('swap')}
          className={`px-4 py-3 font-medium transition-colors ${
            activeTab === 'swap'
              ? 'text-primary border-b-2 border-primary -mb-[2px]'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Swap Tokens
        </button>
        <button
          onClick={() => setActiveTab('send')}
          className={`px-4 py-3 font-medium transition-colors ${
            activeTab === 'send'
              ? 'text-primary border-b-2 border-primary -mb-[2px]'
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
          <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
            <h3 className="font-semibold text-foreground mb-4">Quick Stats</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">24h Volume</span>
                <span className="text-foreground font-medium">$2.3M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total TVL</span>
                <span className="text-foreground font-medium">$45.2M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Swap Fee</span>
                <span className="text-foreground font-medium">0.25%</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-border">
                <span className="text-muted-foreground">Supported Tokens</span>
                <span className="text-foreground font-medium text-right">ARC, USDC, USDT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
