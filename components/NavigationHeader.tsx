'use client';

import React from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { formatAddress } from '@/lib/web3';
import { WalletSelectorModal } from '@/components/WalletSelectorModal';
import { ThemeToggle } from '@/components/ThemeToggle';
import { isAuthorizedWallet } from '@/lib/admin.config';
import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';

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
  const { theme } = useTheme();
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
    <header className={`w-full sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${
      theme === 'dark' 
        ? 'border-b border-white/10 bg-black/20' 
        : 'border-b border-emerald-300/40 bg-white/30'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Top row: Logo and Wallet */}
        <div className="py-3 sm:py-4 flex justify-between items-center gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 rounded-xl bg-primary/30 blur-lg" aria-hidden="true" />
              <img
                src="/arc-logo.png"
                alt="Arc Network"
                className="relative w-8 sm:w-9 h-8 sm:h-9 object-contain"
              />
            </div>
            <h1 className={`text-lg sm:text-xl font-bold tracking-tight truncate transition-colors ${
              theme === 'dark' ? 'text-white' : 'text-emerald-700'
            }`}>
              Arc<span className="text-yellow-400">Swap</span>
            </h1>
          </div>

          {!isConnected ? (
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <ThemeToggle />
              <button
                onClick={openWalletSelector}
                disabled={isLoading}
                className="btn-gradient rounded-lg sm:rounded-xl px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm disabled:opacity-50 whitespace-nowrap"
              >
                {isLoading ? (
                  <span className="animate-spin" aria-hidden="true">⚙️</span>
                ) : (
                  <span className="hidden sm:inline" aria-hidden="true">👛</span>
                )}
                <span className="hidden sm:inline">Connect Wallet</span>
                <span className="sm:hidden">Connect</span>
              </button>
            </div>
          ) : isCorrectChain ? (
            <div className="relative flex items-center gap-2 sm:gap-3 flex-shrink-0">
              {isAuthorizedWallet(address || '') && (
                <Link
                  href="/admin"
                  className={`hidden sm:block text-sm font-semibold transition-colors px-3 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'text-primary hover:text-primary/80 hover:bg-primary/10'
                      : 'text-emerald-600 hover:text-emerald-700 hover:bg-emerald-100/50'
                  }`}
                >
                  Admin
                </Link>
              )}
              <button
                onClick={() => setShowMenu(!showMenu)}
                disabled={isLoading}
                className={`rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-mono transition-colors disabled:opacity-50 truncate ${
                  theme === 'dark' 
                    ? 'text-white hover:bg-white/10'
                    : 'text-emerald-700 hover:bg-emerald-100/50'
                }`}
              >
                {isLoading ? (
                  <span className="animate-spin" aria-hidden="true">⚙️</span>
                ) : (
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse-soft" aria-hidden="true" />
                )}
                {formatAddress(address!)}
              </button>

              {showMenu && (
                <div className={`absolute right-0 mt-2 w-60 glass-card rounded-xl overflow-hidden z-50 ${
                  theme === 'dark' ? '' : 'border-emerald-300/40 bg-white/80'
                }`}>
                  <div className={`p-4 border-b ${
                    theme === 'dark'
                      ? 'border-white/10 bg-black/40 text-gray-400'
                      : 'border-emerald-200/40 bg-emerald-50/50 text-emerald-700/60'
                  }`}>
                    <p className="text-xs mb-1">Connected Address</p>
                    <p className={`text-sm font-mono break-all ${
                      theme === 'dark' ? 'text-white' : 'text-emerald-700'
                    }`}>{address}</p>
                  </div>
                  <button
                    onClick={handleDisconnect}
                    className={`w-full text-left px-4 py-3 font-medium text-sm transition-colors ${
                      theme === 'dark'
                        ? 'hover:bg-red-500/20 text-red-400'
                        : 'hover:bg-red-500/20 text-red-600'
                    }`}
                  >
                    Disconnect Wallet
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <ThemeToggle />
              <button
                onClick={handleSwitchNetwork}
                disabled={isLoading}
                className="btn-primary rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm whitespace-nowrap"
              >
                {isLoading && <span className="animate-spin" aria-hidden="true">⚙️</span>}
                <span className="hidden sm:inline">Switch Network</span>
                <span className="sm:hidden">Switch</span>
              </button>
            </div>
          )}
        </div>

        {/* Navigation tabs */}
        <nav className="flex gap-0.5 sm:gap-1 overflow-x-auto pb-0 scrollbar-hide">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`relative px-2 sm:px-4 py-3 font-medium text-xs sm:text-sm transition-colors whitespace-nowrap ${
                currentPage === item.id
                  ? theme === 'dark' ? 'text-yellow-400' : 'text-emerald-600'
                  : theme === 'dark' 
                    ? 'text-gray-300 hover:text-white'
                    : 'text-emerald-700/60 hover:text-emerald-800'
              }`}
            >
              {item.label}
              {currentPage === item.id && (
                <span className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full ${
                  theme === 'dark'
                    ? 'bg-primary shadow-[0_0_12px_rgba(255,165,0,0.7)]'
                    : 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]'
                }`} />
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
