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
    <div className="fixed bottom-6 left-6 right-6 flex justify-center z-40">
      <button
        onClick={handleDisconnectAndAddNetwork}
        disabled={isProcessing || isLoading || isCorrectChain}
        style={{
          fontFamily: 'var(--font-poppins), sans-serif',
          paddingLeft: '192px',
          paddingRight: '9px',
          fontSize: '18px',
          fontWeight: 400,
          flexDirection: 'column',
          gap: '0px'
        }}
        className="group/button inline-flex shrink-0 items-center justify-center rounded-lg bg-clip-padding whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 border-2 border-cyan-500/50 bg-background/40 backdrop-blur hover:bg-cyan-500/10 hover:text-cyan-300 aria-expanded:bg-cyan-500/20 aria-expanded:text-cyan-300 dark:border-cyan-400/30 dark:bg-input/20 dark:hover:bg-cyan-500/20 shadow-lg shadow-cyan-500/20 h-9"
      >
        {isProcessing && <span className="animate-spin">⚙️</span>}
        {!isCorrectChain ? (
          <>🔌 Disconnect & Add Arc Network</>
        ) : (
          <>✓ Network Connected</>
        )}
      </button>
    </div>
  );
};
