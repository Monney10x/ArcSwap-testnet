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
      <Button
        onClick={handleDisconnectAndAddNetwork}
        disabled={isProcessing || isLoading || isCorrectChain}
        variant={isCorrectChain ? 'outline' : 'default'}
        size="lg"
        className="gap-2"
      >
        {isProcessing && <span className="animate-spin">⚙️</span>}
        {!isCorrectChain ? (
          <>🔌 Disconnect & Add Arc Network</>
        ) : (
          <>✓ Network Connected</>
        )}
      </Button>
    </div>
  );
};
