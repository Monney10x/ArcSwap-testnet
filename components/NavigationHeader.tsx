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
        : 'border-b border-amber-600/30 bg-white/20'
    }`}>
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        {/* Top row: Logo and Wallet */}
        <div className="py-1.5 sm:py-2 flex justify-between items-center gap-1.5">
          <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
            <div className="relative flex-shrink-0">
              <div className={`absolute inset-0 rounded-lg blur-lg ${
                theme === 'dark' ? 'bg-primary/60' : 'bg-amber-500/50'
              }`} aria-hidden="true" />
              <img
                src="/arc-logo.png"
                alt="Arc Network"
                className="relative w-5 sm:w-6 h-5 sm:h-6 object-contain drop-shadow-lg"
              />
            </div>
            <h1 className={`text-xs sm:text-sm font-bold tracking-tight truncate transition-colors ${
              theme === 'dark' ? 'text-white drop-shadow-md' : 'text-amber-600 drop-shadow-md'
            }`}>
              Arc<span className={`${theme === 'dark' ? 'text-yellow-300' : 'text-amber-500'} drop-shadow-md`}>Swap</span>
            </h1>
          </div>

          {!isConnected ? (
            <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
              <ThemeToggle />
              <button
                onClick={openWalletSelector}
                disabled={isLoading}
                className="btn-gradient rounded-md sm:rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-bold disabled:opacity-50 whitespace-nowrap shadow-lg shadow-primary/50 hover:shadow-primary/80 transition-shadow"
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
            <div className="relative flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
              {isAuthorizedWallet(address || '') && (
                <Link
                  href="/admin"
                  className={`hidden sm:block text-xs font-semibold transition-colors px-1.5 py-1 rounded-md ${
                    theme === 'dark'
                      ? 'text-primary hover:text-primary/80 hover:bg-primary/10'
                      : 'text-amber-700 hover:text-amber-800 hover:bg-amber-600/20'
                  }`}
                >
                  Admin
                </Link>
              )}
              <button
                onClick={() => setShowMenu(!showMenu)}
                disabled={isLoading}
                className={`rounded-md sm:rounded-lg px-1.5 sm:px-2.5 py-1 sm:py-1.5 text-xs font-mono transition-all disabled:opacity-50 truncate font-bold shadow-md ${
                  theme === 'dark' 
                    ? 'text-yellow-300 bg-primary/20 hover:bg-primary/30 shadow-primary/30'
                    : 'text-amber-700 bg-amber-500/20 hover:bg-amber-500/30 shadow-amber-500/30'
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
                  theme === 'dark' ? '' : ''
                }`}>
                  <div className={`p-4 border-b ${
                    theme === 'dark'
                      ? 'border-white/10 bg-black/40 text-gray-400'
                      : 'border-amber-600/30 bg-amber-900/10 text-amber-800'
                  }`}>
                    <p className="text-xs mb-1">Connected Address</p>
                    <p className={`text-sm font-mono break-all ${
                      theme === 'dark' ? 'text-white' : 'text-amber-900'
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
        <nav className="flex gap-0 overflow-x-auto pb-0 scrollbar-hide">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`relative px-1 sm:px-2 py-1.5 font-bold text-xs transition-all whitespace-nowrap rounded-sm ${
                currentPage === item.id
                  ? theme === 'dark' 
                    ? 'text-yellow-300 bg-primary/20'
                    : 'text-amber-600 bg-amber-500/20'
                  : theme === 'dark' 
                    ? 'text-gray-400 hover:text-white hover:bg-white/5'
                    : 'text-amber-700/70 hover:text-amber-800 hover:bg-amber-500/10'
              }`}
            >
              {item.label}
              {currentPage === item.id && (
                <span className={`absolute bottom-0 left-0.5 right-0.5 h-1 rounded-full ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-primary via-yellow-400 to-primary shadow-[0_0_8px_rgba(255,193,7,0.8)]'
                    : 'bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 shadow-[0_0_8px_rgba(217,119,6,0.8)]'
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
