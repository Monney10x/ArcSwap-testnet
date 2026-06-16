'use client';

import React from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { formatAddress } from '@/lib/web3';
import { WalletSelectorModal } from '@/components/WalletSelectorModal';
import { ThemeToggle } from '@/components/ThemeToggle';

interface NavigationHeaderProps {
  currentPage: 'swap' | 'liquidity' | 'faucet' | 'quests' | 'leaderboard';
  onPageChange: (page: 'swap' | 'liquidity' | 'faucet' | 'quests' | 'leaderboard') => void;
}

export const NavigationHeader: React.FC<NavigationHeaderProps> = ({ currentPage, onPageChange }) => {
  const {
    address,
    isConnected,
    isLoading,
    isCorrectChain,
    connect,
    disconnect,
    switchNetwork,
    showWalletSelector,
    openWalletSelector,
    closeWalletSelector,
  } = useWeb3();
  const [showMenu, setShowMenu] = React.useState(false);

  const handleSelectWallet = async (walletId: string) => {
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
    <header className="w-full sticky top-0 z-50 border-b border-border bg-[#1a0f05]/80 backdrop-blur-xl group">
      {/* Golden glow accent behind navbar */}
      <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/0 via-orange-500/8 to-orange-500/0 blur-2xl group-hover:via-orange-500/12 transition-all duration-500 -z-10" aria-hidden="true" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top row: Logo and Wallet */}
        <div className="py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-primary/30 blur-lg" aria-hidden="true" />
              <img
                src="/arc-logo.png"
                alt="Arc Network"
                className="relative w-9 h-9 object-contain"
              />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              Arc<span className="text-primary">Swap</span>
            </h1>
          </div>

          {!isConnected ? (
            <div className="flex items-center gap-3">
              <a href="/admin" className="text-xs text-muted-foreground hover:text-foreground transition-colors opacity-60 hover:opacity-100">Admin</a>
              <ThemeToggle />
              <button
                onClick={openWalletSelector}
                disabled={isLoading}
                className="btn-gradient rounded-xl px-5 py-2.5 text-sm disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="animate-spin" aria-hidden="true">⚙️</span>
                ) : (
                  <span aria-hidden="true">👛</span>
                )}
                Connect Wallet
              </button>
            </div>
          ) : isCorrectChain ? (
            <div className="relative flex items-center gap-3">
              <a href="/admin" className="text-xs text-muted-foreground hover:text-foreground transition-colors opacity-60 hover:opacity-100">Admin</a>
              <button
                onClick={() => setShowMenu(!showMenu)}
                disabled={isLoading}
                className="btn-ghost rounded-xl px-4 py-2.5 text-sm font-mono"
              >
                {isLoading ? (
                  <span className="animate-spin" aria-hidden="true">⚙️</span>
                ) : (
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse-soft" aria-hidden="true" />
                )}
                {formatAddress(address!)}
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-60 glass-card rounded-xl overflow-hidden z-50">
                  <div className="p-4 border-b border-border">
                    <p className="text-xs text-muted-foreground mb-1">Connected Address</p>
                    <p className="text-sm font-mono text-foreground break-all">{address}</p>
                  </div>
                  <button
                    onClick={handleDisconnect}
                    className="w-full text-left px-4 py-3 hover:bg-destructive/10 text-destructive font-medium text-sm transition-colors"
                  >
                    Disconnect Wallet
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <a href="/admin" className="text-xs text-muted-foreground hover:text-foreground transition-colors opacity-60 hover:opacity-100">Admin</a>
              <ThemeToggle />
              <button
                onClick={handleSwitchNetwork}
                disabled={isLoading}
                className="btn-primary rounded-xl px-4 py-2.5 text-sm"
              >
                {isLoading && <span className="animate-spin" aria-hidden="true">⚙️</span>}
                Switch Network
              </button>
            </div>
          )}
        </div>

        {/* Navigation tabs */}
        <nav className="flex gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`relative px-4 py-3 font-medium text-sm transition-colors whitespace-nowrap ${
                currentPage === item.id
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
              {currentPage === item.id && (
                <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-primary shadow-[0_0_12px_rgba(255,165,0,0.7)]" />
              )}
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

      <WalletSelectorModal
        isOpen={showWalletSelector}
        onSelect={handleSelectWallet}
        onClose={closeWalletSelector}
        isLoading={isLoading}
      />
    </header>
  );
};
