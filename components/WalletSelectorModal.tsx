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
    id: 'rabby',
    name: 'Rabby Wallet',
    icon: '🐰',
    description: 'User-friendly wallet for DeFi',
  },
  {
    id: 'okx',
    name: 'OKX Wallet',
    icon: '⬜',
    description: 'OKX multichain crypto wallet',
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    icon: '🔗',
    description: 'Connect any mobile wallet via QR code',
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

  const handleWalletSelect = async (walletId: string) => {
    console.log('[v0] Wallet selected:', walletId);
    await onSelect(walletId);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none p-4">
        <div className="glass-card rounded-2xl p-6 max-w-md w-full pointer-events-auto animate-fade-in-up">
          <h2 className="text-xl font-bold text-foreground mb-1">Select Wallet</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Choose which wallet to connect
          </p>

          <div className="space-y-3">
            {SUPPORTED_WALLETS.map((wallet) => (
              <button
                key={wallet.id}
                onClick={() => handleWalletSelect(wallet.id)}
                disabled={isLoading}
                className="w-full p-4 glass-panel rounded-xl hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl" aria-hidden="true">{wallet.icon}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground text-base">{wallet.name}</p>
                    <p className="text-xs text-muted-foreground">{wallet.description}</p>
                  </div>
                  {isLoading && (
                    <span className="animate-spin text-xl" aria-hidden="true">⚙️</span>
                  )}
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={onClose}
            disabled={isLoading}
            className="w-full mt-6 py-2.5 px-4 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50 text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  );
};
