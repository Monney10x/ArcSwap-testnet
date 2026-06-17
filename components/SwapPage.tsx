'use client';

import React, { useState } from 'react';
import { SwapTokens } from './SwapTokens';
import { SendUSDC } from './TokenSwap';
import { StatsCard } from './StatsCard';
import { FeatureCard } from './FeatureCard';

export const SwapPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'swap' | 'send'>('swap');

  return (
    <div className="space-y-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 items-start">
        {/* Left Hero Section */}
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              <span className="text-foreground">Welcome to </span>
              <span className="text-gradient">ArcSwap</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Trade and transfer tokens securely on Arc Testnet.
            </p>
          </div>

          {/* Stats Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatsCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              }
              label="Total Swaps"
              value="24.58K"
              change="12.4%"
              changeType="positive"
            />
            <StatsCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM18 20a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
              }
              label="Total Users"
              value="8.92K"
              change="8.1%"
              changeType="negative"
            />
            <StatsCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              label="Total Liquidity"
              value="$2.45M"
              change="15.7%"
              changeType="positive"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button className="btn-primary px-8 py-3 rounded-lg font-semibold">
              Swap Tokens
            </button>
            <button className="btn-ghost px-8 py-3 rounded-lg font-semibold">
              Send USDC
            </button>
          </div>

          {/* USDC Balance Card */}
          <div className="glass-card p-6 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Your USDC Balance</p>
                <h3 className="text-3xl font-bold text-foreground">14.994291 USDC</h3>
              </div>
              <div className="p-3 rounded-lg bg-primary/20 text-primary">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.516 2.601a1 1 0 00-1.032 0C6.118 3.22 3.402 5.231 3.402 8.27c0 3.39 2.973 5.923 4.064 6.712a1 1 0 001.068 0c1.09-.789 4.064-3.322 4.064-6.712 0-3.04-2.716-5.05-3.082-5.669z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m7.6-4.06a9 9 0 11-12.54.52M9 12l2 2 4-4" />
                </svg>
              }
              title="Secure"
              description="Audited & Secure"
            />
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              title="Fast"
              description="Low Fees & Fast"
            />
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              title="Reliable"
              description="99.9% Uptime"
            />
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                </svg>
              }
              title="Decentralized"
              description="On-Chain Execution"
            />
          </div>
        </div>

        {/* Right Swap Panel - Fixed on Desktop */}
        <div className="h-fit sticky top-20">
          <div className="glass-card p-6 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Swap</h2>
              <div className="flex gap-2">
                <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </button>
                <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Main Swap Component */}
            {activeTab === 'swap' && <SwapTokens />}
            {activeTab === 'send' && <SendUSDC />}
          </div>
        </div>
      </div>
    </div>
  );
};
