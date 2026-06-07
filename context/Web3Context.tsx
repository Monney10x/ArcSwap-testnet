'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  connectWallet,
  switchToArcTestnet,
  getCurrentChainId,
  getUSDCBalance,
  isWalletConnected,
} from '@/lib/web3';
import { ARC_TESTNET } from '@/lib/network';

interface Web3ContextType {
  address: string | null;
  isConnected: boolean;
  isLoading: boolean;
  balance: string | null;
  chainId: number | null;
  isCorrectChain: boolean;
  error: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  switchNetwork: () => Promise<void>;
  refreshBalance: () => Promise<void>;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const Web3Provider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [balance, setBalance] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isCorrectChain = chainId === ARC_TESTNET.id;

  // Check if wallet is already connected
  useEffect(() => {
    const checkWalletConnection = async () => {
      setIsLoading(true);
      try {
        const connectedAddress = await isWalletConnected();
        if (connectedAddress) {
          setAddress(connectedAddress);
          setIsConnected(true);

          // Get current chain
          const currentChainId = await getCurrentChainId();
          setChainId(currentChainId);

          // Get balance if on correct chain
          if (currentChainId === ARC_TESTNET.id) {
            const bal = await getUSDCBalance(connectedAddress);
            setBalance(bal);
          }
        }
      } catch (err: any) {
        console.log('[v0] Wallet check: No provider available - this is normal in preview');
      } finally {
        setIsLoading(false);
      }
    };

    checkWalletConnection();

    // Listen for account changes only if provider exists
    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        window.ethereum.on('accountsChanged', (accounts: string[]) => {
          if (accounts.length === 0) {
            setAddress(null);
            setIsConnected(false);
            setBalance(null);
            setError(null);
          } else {
            setAddress(accounts[0]);
            setIsConnected(true);
          }
        });

        window.ethereum.on('chainChanged', () => {
          window.location.reload();
        });
      } catch (err) {
        console.log('[v0] Provider listeners not available');
      }
    }

    return () => {
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          window.ethereum.removeAllListeners('accountsChanged');
          window.ethereum.removeAllListeners('chainChanged');
        } catch (err) {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  const connect = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const connectedAddress = await connectWallet();
      setAddress(connectedAddress);
      setIsConnected(true);

      // Switch to Arc Testnet
      await switchToArcTestnet();
      const currentChainId = await getCurrentChainId();
      setChainId(currentChainId);

      // Get balance
      const bal = await getUSDCBalance(connectedAddress);
      setBalance(bal);
    } catch (err: any) {
      setError(err.message || 'Failed to connect wallet');
      setIsConnected(false);
    } finally {
      setIsLoading(false);
    }
  };

  const disconnect = () => {
    setAddress(null);
    setIsConnected(false);
    setBalance(null);
    setChainId(null);
    setError(null);
  };

  const switchNetwork = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await switchToArcTestnet();
      const currentChainId = await getCurrentChainId();
      setChainId(currentChainId);

      if (address) {
        const bal = await getUSDCBalance(address);
        setBalance(bal);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to switch network');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshBalance = async () => {
    if (!address || !isCorrectChain) return;

    try {
      const bal = await getUSDCBalance(address);
      setBalance(bal);
    } catch (err: any) {
      console.error('[v0] Error refreshing balance:', err);
      setError('Failed to refresh balance');
    }
  };

  return (
    <Web3Context.Provider
      value={{
        address,
        isConnected,
        isLoading,
        balance,
        chainId,
        isCorrectChain,
        error,
        connect,
        disconnect,
        switchNetwork,
        refreshBalance,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
};

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within Web3Provider');
  }
  return context;
};
