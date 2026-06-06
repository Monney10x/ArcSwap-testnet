'use client';

import { Header } from '@/components/Header';
import { BalanceCard } from '@/components/BalanceCard';
import { FaucetCard } from '@/components/FaucetCard';
import { TokenSwap } from '@/components/TokenSwap';
import { NetworkInfo } from '@/components/NetworkInfo';
import { NetworkActionButton } from '@/components/NetworkActionButton';

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Arc Testnet Dashboard
          </h1>
          <p className="text-lg text-muted-foreground">
            Connect your wallet, claim testnet tokens, and transfer USDC on Arc Testnet
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BalanceCard />
          <FaucetCard />
        </div>

        {/* Token Swap */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TokenSwap />
        </div>

        {/* Network Info */}
        <div className="grid grid-cols-1 gap-6 pb-24">
          <NetworkInfo />
        </div>

        {/* Footer Info */}
        <div className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-lg text-center">
          <h3 className="font-semibold text-blue-900 mb-2">Real Arc Testnet Integration</h3>
          <p className="text-sm text-blue-900 mb-3">
            This dashboard connects to real Arc Testnet infrastructure with authentic USDC transactions.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-blue-800">
            <span>✓ Real wallet connection (MetaMask via EIP-6963)</span>
            <span>✓ Real USDC balance</span>
            <span>✓ Official Circle faucet</span>
            <span>✓ Testnet transactions on explorer</span>
          </div>
        </div>
      </div>

      <NetworkActionButton />
    </main>
  );
}
