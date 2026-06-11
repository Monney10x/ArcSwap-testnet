'use client';

import React from 'react';
import { useWeb3 } from '@/context/Web3Context';

export const FaucetCard: React.FC = () => {
  const { connectWallet } = useWeb3();

  const wallets = [
    { id: 'metamask', name: 'MetaMask', icon: '🦊' },
    { id: 'okx', name: 'OKX', icon: '🟣' },
    { id: 'rabby', name: 'Rabby', icon: '🐰' }
  ];

  return (
    <div className="bg-white border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Get Testnet Tokens</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Connect your wallet to access the Circle faucet
          </p>
        </div>
        <div className="text-2xl">💧</div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-blue-900">
          Select a wallet below to connect and claim tokens from the Circle faucet
        </p>
      </div>

      <div className="flex gap-3 mb-4">
        {wallets.map((wallet) => (
          <button
            key={wallet.id}
            onClick={() => connectWallet(wallet.id as any)}
            className="flex-1 px-4 py-3 border border-border rounded-lg hover:bg-secondary transition-colors flex items-center justify-center gap-2 font-medium text-sm"
          >
            <span>{wallet.icon}</span>
            {wallet.name}
          </button>
        ))}
      </div>

      <p className="text-xs text-muted-foreground text-center">
        After connecting, you can claim 1000 USDC tokens from faucet.circle.com
      </p>
    </div>
  );
};
