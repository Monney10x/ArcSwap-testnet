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
          <div className="flex items-center gap-4">
            <img 
              src="/arc-logo.png" 
              alt="Arc Network" 
              className="w-10 h-10 object-contain"
            />
            <h1 className="text-xl font-bold text-foreground">ArcSwap</h1>
            <a
              href="https://x.com/Moneyz0x"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white text-xs font-semibold rounded-lg hover:from-cyan-400 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/60 flex items-center gap-2"
            >
              <span>𝕏</span>
              <span>@Moneyz0x</span>
            </a>
          </div>

          {!isConnected ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleConnect('metamask')}
                disabled={isLoading}
                className="px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg hover:from-cyan-400 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/60 disabled:opacity-50 flex items-center gap-2 text-sm font-semibold"
              >
                <span>🦊</span>
                <span>MetaMask</span>
              </button>
              <button
                onClick={() => handleConnect('okx')}
                disabled={isLoading}
                className="px-4 py-2.5 bg-gradient-to-r from-violet-600 to-violet-700 text-white rounded-lg hover:from-violet-500 hover:to-violet-600 transition-all shadow-lg shadow-violet-500/40 hover:shadow-violet-500/60 disabled:opacity-50 flex items-center gap-2 text-sm font-semibold"
              >
                <span>⬜</span>
                <span>OKX</span>
              </button>
              <button
                onClick={() => handleConnect('rabby')}
                disabled={isLoading}
                className="px-4 py-2.5 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-lg hover:from-pink-400 hover:to-pink-500 transition-all shadow-lg shadow-pink-500/40 hover:shadow-pink-500/60 disabled:opacity-50 flex items-center gap-2 text-sm font-semibold"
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
                  ? 'border-cyan-500 text-cyan-400 shadow-lg shadow-cyan-500/20'
                  : 'border-transparent text-muted-foreground hover:text-cyan-300'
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
