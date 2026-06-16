'use client';

import React, { useState } from 'react';
import { SwapTokens } from './SwapTokens';
import { SendUSDC } from './TokenSwap';

export const SwapPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'swap' | 'send'>('swap');

  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl glass-card px-6 sm:px-10 py-12 sm:py-14 mb-10">
        {/* Animated ambient orbs */}
        <div
          className="hero-orb animate-orb-drift"
          style={{ width: 320, height: 320, top: -120, right: -60, background: 'rgba(0, 229, 255, 0.22)' }}
          aria-hidden="true"
        />
        <div
          className="hero-orb animate-orb-drift-slow"
          style={{ width: 280, height: 280, bottom: -140, left: -40, background: 'rgba(124, 58, 237, 0.22)' }}
          aria-hidden="true"
        />

        <div className="relative">
          <div className="status-badge mb-6">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-soft shadow-[0_0_8px_rgba(34,211,167,0.9)]" aria-hidden="true" />
            Arc Testnet · Live Network
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gradient mb-4 text-balance max-w-3xl">
            Welcome to ArcSwap
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed text-pretty">
            Trade, earn, and explore the future of decentralized finance. Fast, secure, and transparent token swapping.
          </p>

          {/* Dashboard-style metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-9">
            {[
              { label: '24h Volume', value: '$2.3M', color: '#10B981' },
              { label: 'Total TVL', value: '$45.2M', color: '#00E5FF' },
              { label: 'Swap Fee', value: '0.25%', color: '#7C3AED' },
              { label: 'Pairs', value: '3', color: '#94A3B8' },
            ].map((metric) => (
              <div key={metric.label} className="glass-panel rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: metric.color, boxShadow: `0 0 8px ${metric.color}` }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-muted-foreground">{metric.label}</span>
                </div>
                <p className="text-xl font-bold text-foreground">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="inline-flex items-center gap-1 mb-8 p-1 rounded-xl glass-panel">
        <button
          onClick={() => setActiveTab('swap')}
          className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 ${
            activeTab === 'swap'
              ? 'bg-primary text-primary-foreground shadow-[0_4px_16px_-6px_rgba(0,229,255,0.6)]'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Swap Tokens
        </button>
        <button
          onClick={() => setActiveTab('send')}
          className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 ${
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
          <div className="glass-card card-lift rounded-2xl p-6 sticky top-28">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <span className="stat-tile bg-primary/10 text-primary text-base" aria-hidden="true">📊</span>
                <h3 className="font-semibold text-foreground">Quick Stats</h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-soft" aria-hidden="true" />
                Live
              </span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="glass-panel rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#10B981', boxShadow: '0 0 10px rgba(16,185,129,0.7)' }} aria-hidden="true" />
                  <span className="text-muted-foreground">24h Volume</span>
                </div>
                <span className="text-foreground font-semibold">$2.3M</span>
              </div>
              <div className="glass-panel rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#00E5FF', boxShadow: '0 0 10px rgba(0,229,255,0.7)' }} aria-hidden="true" />
                  <span className="text-muted-foreground">Total TVL</span>
                </div>
                <span className="text-foreground font-semibold">$45.2M</span>
              </div>
              <div className="glass-panel rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#7C3AED', boxShadow: '0 0 10px rgba(124,58,237,0.7)' }} aria-hidden="true" />
                  <span className="text-muted-foreground">Swap Fee</span>
                </div>
                <span className="text-foreground font-semibold">0.25%</span>
              </div>
              <div className="flex justify-between items-center pt-4 mt-1 border-t border-border">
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
