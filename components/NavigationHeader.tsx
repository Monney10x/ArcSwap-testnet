'use client';

import React from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { formatAddress } from '@/lib/web3';
import { Button } from '@/components/ui/button';

interface NavigationHeaderProps {
  currentPage: 'swap' | 'liquidity' | 'faucet' | 'quests' | 'leaderboard';
  onPageChange: (page: 'swap' | 'liquidity' | 'faucet' | 'quests' | 'leaderboard') => void;
}

export const NavigationHeader: React.FC<NavigationHeaderProps> = ({ currentPage, onPageChange }) => {
  const { address, isConnected, isLoading, isCorrectChain, connect, disconnect, switchNetwork } = useWeb3();
  const [showMenu, setShowMenu] = React.useState(false);

  const handleConnect = async (walletId: string) => {
    await connect(walletId);
  };

  const handleDisconnect = () => {
    disconnect();
    setShowMenu(false);
  };

  const handleSwitchNetwork = async () => {
    await switchNetwork();
    setShowMenu(false);
  };

  const navItems = [
    { id: 'swap', label: 'Swap' },
    { id: 'liquidity', label: 'Liquidity' },
    { id: 'faucet', label: 'Faucet' },
    { id: 'quests', label: 'Quests' },
    { id: 'leaderboard', label: 'Leaderboard' },
  ] as const;

  return (
    <header className="w-full border-b border-border bg-background sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top row: Logo and Wallet */}
        <div className="py-4 flex justify-between items-center border-b border-border/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">ArcSwap</h1>
          </div>

          {!isConnected ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleConnect('metamask')}
                disabled={isLoading}
                className="px-3 py-2 border border-border rounded-lg hover:bg-secondary/50 transition-colors disabled:opacity-50 flex items-center gap-2 text-sm font-medium"
              >
                <span>🦊</span>
                <span>MetaMask</span>
              </button>
              <button
                onClick={() => handleConnect('okx')}
                disabled={isLoading}
                className="px-3 py-2 border border-border rounded-lg hover:bg-secondary/50 transition-colors disabled:opacity-50 flex items-center gap-2 text-sm font-medium"
              >
                <span>⬜</span>
                <span>OKX</span>
              </button>
              <button
                onClick={() => handleConnect('rabby')}
                disabled={isLoading}
                className="px-3 py-2 border border-border rounded-lg hover:bg-secondary/50 transition-colors disabled:opacity-50 flex items-center gap-2 text-sm font-medium"
              >
                <span>🐰</span>
                <span>Rabby</span>
              </button>
            </div>
          ) : isCorrectChain ? (
            <div className="relative">
              <Button
                onClick={() => setShowMenu(!showMenu)}
                disabled={isLoading}
                className="gap-2"
              >
                {isLoading && <span className="animate-spin">⚙️</span>}
                {formatAddress(address!)}
              </Button>
              
              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                  <div className="p-3 border-b border-border">
                    <p className="text-xs text-muted-foreground">Connected Address</p>
                    <p className="text-sm font-mono text-foreground break-all">{address}</p>
                  </div>
                  <button
                    onClick={handleDisconnect}
                    className="w-full text-left px-4 py-2 hover:bg-secondary text-destructive font-medium text-sm"
                  >
                    Disconnect Wallet
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Button
              onClick={handleSwitchNetwork}
              disabled={isLoading}
              className="gap-2"
            >
              {isLoading && <span className="animate-spin">⚙️</span>}
              Switch Network
            </Button>
          )}
        </div>

        {/* Navigation tabs */}
        <nav className="flex gap-1 py-0 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`px-4 py-3 font-medium text-sm transition-colors whitespace-nowrap border-b-2 ${
                currentPage === item.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {showMenu && isConnected && isCorrectChain && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowMenu(false)}
        />
      )}
    </header>
  );
};
