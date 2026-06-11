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
            Claim USDC tokens from the Circle faucet
          </p>
        </div>
        <div className="text-2xl">💧</div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
        <p className="text-sm text-blue-900">
          Click below to open the official Circle faucet and claim tokens
        </p>
      </div>

      <a
        href={FAUCET_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full px-4 py-3 text-center font-semibold text-white bg-blue-500 hover:bg-blue-600 rounded transition-colors"
      >
        Open Circle Faucet
      </a>

      <p className="text-xs text-muted-foreground mt-4 text-center">
        Visit faucet.circle.com to claim 1000 USDC per wallet every 24 hours
      </p>
    </div>
  );
};
