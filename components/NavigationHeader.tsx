'use client';

import React from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { formatAddress } from '@/lib/web3';
import { WalletSelectorModal } from '@/components/WalletSelectorModal';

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
    <header className="w-full sticky top-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
      <div className="max-w-7xl mx-auto nav-floating rounded-2xl px-4 sm:px-6">
        {/* Top row: Logo, Nav, Wallet */}
        <div className="h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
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

          {/* Navigation tabs - centered on desktop */}
          <nav className="hidden md:flex items-center gap-1 mx-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`relative px-4 py-2 font-medium text-sm rounded-lg transition-all duration-300 whitespace-nowrap ${
                  currentPage === item.id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <span className="absolute -bottom-px left-3 right-3 h-0.5 rounded-full bg-primary shadow-[0_0_12px_rgba(0,229,255,0.8)] animate-fade-in-up" />
                )}
              </button>
            ))}
          </nav>

          {!isConnected ? (
            <button
              onClick={openWalletSelector}
              disabled={isLoading}
              className="btn-gradient rounded-2xl px-5 py-2.5 text-sm glow-primary hover-scale disabled:opacity-50 shrink-0"
            >
              {isLoading ? (
                <span className="animate-spin" aria-hidden="true">⚙️</span>
              ) : (
                <span aria-hidden="true">👛</span>
              )}
              Connect Wallet
            </button>
          ) : isCorrectChain ? (
            <div className="relative shrink-0">
              <button
                onClick={() => setShowMenu(!showMenu)}
                disabled={isLoading}
                className="btn-ghost rounded-2xl px-4 py-2.5 text-sm font-mono"
              >
                {isLoading ? (
                  <span className="animate-spin" aria-hidden="true">⚙️</span>
                ) : (
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse-soft shadow-[0_0_8px_rgba(34,211,167,0.9)]" aria-hidden="true" />
                )}
                {formatAddress(address!)}
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-60 glass-card rounded-2xl overflow-hidden z-50 animate-fade-in-up">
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
            <button
              onClick={handleSwitchNetwork}
              disabled={isLoading}
              className="btn-primary rounded-2xl px-4 py-2.5 text-sm shrink-0"
            >
              {isLoading && <span className="animate-spin" aria-hidden="true">⚙️</span>}
              Switch Network
            </button>
          )}
        </div>

        {/* Navigation tabs - mobile */}
        <nav className="flex md:hidden gap-1 overflow-x-auto pb-2 -mt-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`relative px-3 py-2 font-medium text-sm rounded-lg transition-colors whitespace-nowrap ${
                currentPage === item.id
                  ? 'text-primary bg-white/5'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
              {currentPage === item.id && (
                <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-primary shadow-[0_0_12px_rgba(0,229,255,0.7)]" />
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
