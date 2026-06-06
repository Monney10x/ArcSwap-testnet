'use client';

import React, { useState } from 'react';
import { NavigationHeader } from '@/components/NavigationHeader';
import { TokenSwap } from '@/components/TokenSwap';
import { FaucetCard } from '@/components/FaucetCard';
import { ComingSoon } from '@/components/ComingSoon';
import { NetworkActionButton } from '@/components/NetworkActionButton';

export default function Page() {
  const [currentPage, setCurrentPage] = useState<'swap' | 'liquidity' | 'faucet' | 'quests' | 'leaderboard'>('swap');

  return (
    <main className="min-h-screen bg-background">
      <NavigationHeader currentPage={currentPage} onPageChange={setCurrentPage} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentPage === 'swap' && (
          <div>
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">Welcome to ArcSwap</h1>
              <p className="text-lg text-muted-foreground">
                Trade, earn, and explore the future of decentralized finance. Fast, secure, and transparent token swapping.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <TokenSwap />
              </div>
              <div>
                <div className="bg-card border border-border rounded-lg p-6">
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
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'liquidity' && (
          <ComingSoon
            title="Liquidity Pools"
            description="Provide liquidity to earn rewards. This feature will be live soon."
          />
        )}

        {currentPage === 'faucet' && (
          <div>
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">Arc Testnet Faucet</h1>
              <p className="text-lg text-muted-foreground">
                Claim free testnet tokens to try out ArcSwap and the Arc ecosystem.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl">
              <FaucetCard />
            </div>
          </div>
        )}

        {currentPage === 'quests' && (
          <ComingSoon
            title="Quests"
            description="Complete tasks to earn rewards and unlock exclusive features."
          />
        )}

        {currentPage === 'leaderboard' && (
          <ComingSoon
            title="Leaderboard"
            description="Compete with other traders and earn recognition in the Arc community."
          />
        )}
      </div>

      <NetworkActionButton />
    </main>
  );
}

