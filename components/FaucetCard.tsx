'use client';

import React, { useState } from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { Button } from '@/components/ui/button';
import { FAUCET_URL } from '@/lib/network';

export const FaucetCard: React.FC = () => {
  const { address, isConnected, isCorrectChain } = useWeb3();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenFaucet = () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (!isCorrectChain) {
      alert('Please switch to Arc Testnet');
      return;
    }

    setIsOpening(true);
    window.open(FAUCET_URL, '_blank', 'width=1024,height=768');
    setTimeout(() => setIsOpening(false), 1000);
  };

  return (
    <div className="bg-white border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Get Testnet Tokens</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Claim free USDC tokens from the official Arc Testnet faucet
          </p>
        </div>
        <div className="text-2xl">💧</div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-900">
            <strong>Status:</strong> Official Circle faucet (real token distribution)
          </p>
        </div>

        {!isConnected ? (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-sm text-amber-900">
              Connect your wallet to claim tokens
            </p>
          </div>
        ) : !isCorrectChain ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-900">
              Please switch to Arc Testnet to proceed
            </p>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-sm text-green-900">
              <strong>Wallet:</strong> {address?.slice(0, 10)}...{address?.slice(-8)}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-2 mb-4">
        <p className="text-xs text-muted-foreground font-semibold">Claim Instructions:</p>
        <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
          <li>Ensure you&apos;re on Arc Testnet network</li>
          <li>Click &quot;Open Faucet&quot; below</li>
          <li>Follow the official Circle faucet process</li>
          <li>Tokens will be deposited to your wallet</li>
        </ol>
      </div>

      <Button
        onClick={handleOpenFaucet}
        disabled={!isConnected || !isCorrectChain || isOpening}
        className="w-full gap-2"
      >
        {isOpening ? (
          <>
            <span className="animate-spin">⏳</span>
            Opening Faucet...
          </>
        ) : (
          <>
            💧 Open Faucet
          </>
        )}
      </Button>

      <p className="text-xs text-muted-foreground mt-4">
        This opens the official Circle faucet at{' '}
        <code className="bg-muted px-2 py-1 rounded text-xs">faucet.circle.com</code>
      </p>
    </div>
  );
};
