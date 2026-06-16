'use client';

import React from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { addArcNetwork } from '@/lib/web3';
import { Button } from '@/components/ui/button';

export const NetworkActionButton: React.FC = () => {
  const { isConnected, isLoading, isCorrectChain, disconnect } = useWeb3();
  const [isProcessing, setIsProcessing] = React.useState(false);

  if (!isConnected) {
    return null;
  }

  const handleDisconnectAndAddNetwork = async () => {
    setIsProcessing(true);
    try {
      // Disconnect wallet
      disconnect();
      
      // Add network to wallet
      await addArcNetwork();
    } catch (error: any) {
      console.error('[v0] Error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full flex justify-center pt-6">
      <button
        onClick={handleDisconnectAndAddNetwork}
        disabled={isProcessing || isLoading || isCorrectChain}
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed ${
          isCorrectChain
            ? 'glass-panel text-success disabled:opacity-100'
            : 'btn-ghost hover:border-primary/40'
        }`}
      >
        {isProcessing && <span className="animate-spin" aria-hidden="true">⚙️</span>}
        {!isCorrectChain ? (
          <>
            <span aria-hidden="true">🔌</span>
            Disconnect &amp; Add Arc Network
          </>
        ) : (
          <>
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-soft" aria-hidden="true" />
            Network Connected
          </>
        )}
      </button>
    </div>
  );
};
