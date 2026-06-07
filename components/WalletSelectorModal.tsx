'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

export interface WalletProvider {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const SUPPORTED_WALLETS: WalletProvider[] = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: '🦊',
    description: 'Popular Web3 wallet browser extension',
  },
  {
    id: 'okx',
    name: 'OKX Wallet',
    icon: '⬜',
    description: 'OKX multichain crypto wallet',
  },
  {
    id: 'rabby',
    name: 'Rabby Wallet',
    icon: '🐰',
    description: 'User-friendly wallet for DeFi',
  },
];

interface WalletSelectorModalProps {
  isOpen: boolean;
  onSelect: (walletId: string) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

export const WalletSelectorModal: React.FC<WalletSelectorModalProps> = ({
  isOpen,
  onSelect,
  onClose,
  isLoading,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full mx-4">
        <h2 className="text-xl font-bold text-foreground mb-2">Connect Wallet</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Select a wallet to connect to ArcSwap
        </p>

        <div className="space-y-3">
          {SUPPORTED_WALLETS.map((wallet) => (
            <button
              key={wallet.id}
              onClick={() => onSelect(wallet.id)}
              disabled={isLoading}
              className="w-full p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{wallet.icon}</span>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{wallet.name}</p>
                  <p className="text-xs text-muted-foreground">{wallet.description}</p>
                </div>
                {isLoading && (
                  <span className="animate-spin">⚙️</span>
                )}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          disabled={isLoading}
          className="w-full mt-6 py-2 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
