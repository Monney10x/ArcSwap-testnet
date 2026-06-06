'use client';

import React from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { formatAddress } from '@/lib/web3';
import { Button } from '@/components/ui/button';

export const Header: React.FC = () => {
  const { address, isConnected, isLoading, isCorrectChain, connect, disconnect, switchNetwork } = useWeb3();

  const handleClick = async () => {
    if (isConnected && !isCorrectChain) {
      await switchNetwork();
    } else if (isConnected) {
      disconnect();
    } else {
      await connect();
    }
  };

  return (
    <header className="w-full border-b border-border bg-background sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg" />
          <h1 className="text-xl font-bold text-foreground">Arc Testnet</h1>
        </div>

        <div className="flex items-center gap-2">
          {isConnected && isCorrectChain && (
            <div className="px-3 py-1.5 bg-green-50 text-green-700 text-sm rounded-lg border border-green-200">
              Connected
            </div>
          )}
          {isConnected && !isCorrectChain && (
            <div className="px-3 py-1.5 bg-amber-50 text-amber-700 text-sm rounded-lg border border-amber-200">
              Wrong Network
            </div>
          )}

          <Button
            onClick={handleClick}
            disabled={isLoading}
            className="gap-2"
          >
            {isLoading && <span className="animate-spin">⚙️</span>}
            {!isConnected ? (
              'Connect Wallet'
            ) : isCorrectChain ? (
              formatAddress(address!)
            ) : (
              'Switch Network'
            )}
          </Button>
        </div>
      </div>
    </header>
  );
};
