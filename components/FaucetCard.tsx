'use client';

import React from 'react';
import { FAUCET_URL } from '@/lib/network';

export const FaucetCard: React.FC = () => {

  return (
    <div className="bg-white border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Get Testnet Tokens</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Claim real USDC tokens from the Circle faucet
          </p>
        </div>
        <div className="text-2xl">💧</div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold text-blue-900 mb-3">How to Claim Tokens:</p>
        <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
          <li>Click the button below</li>
          <li>You will be taken to faucet.circle.com</li>
          <li>Connect your wallet (MetaMask, OKX, or Rabby)</li>
          <li>Make sure you are on Arc Testnet network</li>
          <li>Click "Claim" or "Get Tokens"</li>
          <li>Wait for confirmation - tokens will arrive in seconds</li>
          <li>Check your wallet balance to see the new tokens</li>
        </ol>
      </div>

      <a
        href={FAUCET_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full px-4 py-3 text-center font-semibold text-white bg-blue-500 hover:bg-blue-600 rounded transition-colors"
      >
        🔗 Open Official Circle Faucet
      </a>

      <p className="text-xs text-muted-foreground mt-4 text-center">
        Visit <code className="bg-muted px-2 py-1 rounded text-xs">faucet.circle.com</code> to claim tokens
      </p>
    </div>
  );
};
