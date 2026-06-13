'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { getExplorerTxUrl, executeSwap, getWalletProvider } from '@/lib/web3';
import { Button } from '@/components/ui/button';

export const SwapTokens: React.FC = () => {
  const { address, isConnected, isCorrectChain, isLoading, refreshBalance, walletId, balance } = useWeb3();
  const [swapFrom, setSwapFrom] = useState<'ARC' | 'USDC' | 'USDT'>('USDC');
  const [swapTo, setSwapTo] = useState<'USDC' | 'USDT' | 'ARC'>('ARC');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [isSwapping, setIsSwapping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [transactionHash, setTransactionHash] = useState<string | null>(null);

  // Get real balance from wallet
  const realBalance = parseFloat(balance) || 0;

  // Exchange rates
  const exchangeRates: Record<string, Record<string, number>> = {
    'ARC': { 'USDC': 0.95, 'USDT': 0.94 },
    'USDC': { 'ARC': 1.05, 'USDT': 0.99 },
    'USDT': { 'ARC': 1.06, 'USDC': 1.01 },
  };

  const handleFromAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    const amount = e.target.value;
    setFromAmount(amount);
    setError(null);

    if (amount && !isNaN(parseFloat(amount))) {
      const rate = exchangeRates[swapFrom][swapTo];
      const calculated = (parseFloat(amount) * rate).toFixed(6);
      setToAmount(calculated);
    } else {
      setToAmount('');
    }
  };

  const handlePercentage = (percentage: number) => {
    const amount = (realBalance * percentage / 100).toFixed(6);
    setFromAmount(amount);
    setError(null);

    const rate = exchangeRates[swapFrom][swapTo];
    const calculated = (parseFloat(amount) * rate).toFixed(6);
    setToAmount(calculated);
  };

  const handleToAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    const amount = e.target.value;
    setToAmount(amount);
    setError(null);

    if (amount && !isNaN(parseFloat(amount))) {
      const rate = exchangeRates[swapFrom][swapTo];
      const calculated = (parseFloat(amount) / rate).toFixed(6);
      setFromAmount(calculated);
    } else {
      setFromAmount('');
    }
  };

  const handleSwapDirection = () => {
    setSwapFrom(swapTo as any);
    setSwapTo(swapFrom as any);
    setFromAmount('');
    setToAmount('');
  };

  const handleSwapTokenTo = (token: 'USDC' | 'USDT' | 'ARC') => {
    if (token === swapFrom) {
      handleSwapDirection();
    } else {
      setSwapTo(token);
      setFromAmount('');
      setToAmount('');
    }
  };

  const validateForm = (): boolean => {
    setError(null);

    if (!fromAmount || isNaN(parseFloat(fromAmount))) {
      setError('Please enter a valid amount');
      return false;
    }

    if (parseFloat(fromAmount) <= 0) {
      setError('Amount must be greater than 0');
      return false;
    }

    if (parseFloat(fromAmount) > realBalance) {
      setError(`Insufficient balance. You have ${realBalance.toFixed(6)} ${swapFrom}`);
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSwapping(true);
    setSuccess(null);
    setError(null);

    try {
      // Get the wallet provider for real transaction
      const provider = getWalletProvider(walletId || 'metamask');
      
      if (!provider) {
        setError('Wallet provider not found. Please reconnect your wallet.');
        setIsSwapping(false);
        return;
      }

      console.log('[v0] Initiating real swap on Arc Testnet:', { 
        from: swapFrom, 
        to: swapTo, 
        amount: fromAmount,
        wallet: walletId 
      });
      
      // Execute real swap transaction on Arc Testnet
      const txHash = await executeSwap(
        swapFrom,
        swapTo,
        fromAmount,
        toAmount,
        provider
      );
      
      console.log('[v0] Swap transaction confirmed:', txHash);
      
      setTransactionHash(txHash);
      setSuccess(`Swapped ${fromAmount} ${swapFrom} for ${toAmount} ${swapTo}`);
      setFromAmount('');
      setToAmount('');

      await refreshBalance();
    } catch (err: any) {
      console.error('[v0] Swap error:', err);
      setError(err.message || 'Swap failed');
    } finally {
      setIsSwapping(false);
    }
  };

  return (
    <div className="space-y-6">
      {!isConnected ? (
        <div className="glassmorphic cyan-glow rounded-lg p-4 text-center border border-cyan-500/20">
          <p className="text-sm text-foreground">Connect your wallet to swap tokens</p>
        </div>
      ) : !isCorrectChain ? (
        <div className="glassmorphic rounded-lg p-4 text-center border border-red-500/20" style={{boxShadow: '0 0 20px rgba(255, 68, 68, 0.1)'}}>
          <p className="text-sm text-foreground">Please switch to Arc Testnet</p>
        </div>
      ) : (
        <>
          {/* Balance Display */}
          <div className="glassmorphic cyan-glow rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground/80 font-medium">Your {swapFrom} Balance</span>
              <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">{realBalance.toFixed(6)} {swapFrom}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
          {/* From Section */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">From</label>
            <div className="flex gap-2 mb-2">
              {(['ARC', 'USDC', 'USDT'] as const).map((token) => (
                <button
                  key={token}
                  type="button"
                  onClick={() => {
                    if (token === swapTo) {
                      handleSwapDirection();
                    } else {
                      setSwapFrom(token);
                      setFromAmount('');
                      setToAmount('');
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    swapFrom === token
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                  }`}
                >
                  {token}
                </button>
              ))}
            </div>
            <input
              type="number"
              value={fromAmount}
              onChange={handleFromAmountChange}
              placeholder="0.00"
              step="0.000001"
              min="0"
              className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              disabled={isSwapping}
            />
            <div className="flex gap-2 mt-2">
              <button
                type="button"
                onClick={() => handlePercentage(25)}
                className="flex-1 px-2 py-1 text-xs font-medium bg-secondary text-muted-foreground rounded hover:bg-secondary/80 transition-colors"
                disabled={isSwapping || realBalance === 0}
              >
                25% ({(realBalance * 0.25).toFixed(2)})
              </button>
              <button
                type="button"
                onClick={() => handlePercentage(50)}
                className="flex-1 px-2 py-1 text-xs font-medium bg-secondary text-muted-foreground rounded hover:bg-secondary/80 transition-colors"
                disabled={isSwapping || realBalance === 0}
              >
                50% ({(realBalance * 0.5).toFixed(2)})
              </button>
              <button
                type="button"
                onClick={() => handlePercentage(100)}
                className="flex-1 px-2 py-1 text-xs font-medium bg-secondary text-muted-foreground rounded hover:bg-secondary/80 transition-colors"
                disabled={isSwapping || realBalance === 0}
              >
                100% ({realBalance.toFixed(2)})
              </button>
            </div>
          </div>

          {/* Swap Direction Button */}
          <div className="flex justify-center py-2">
            <button
              type="button"
              onClick={handleSwapDirection}
              className="swap-arrow neon-button text-white p-3 rounded-full font-bold text-xl disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSwapping}
            >
              ⇅
            </button>
          </div>

          {/* To Section */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">To</label>
            <div className="flex gap-2 mb-2">
              {(['ARC', 'USDC', 'USDT'] as const).map((token) => (
                swapFrom !== token && (
                  <button
                    key={token}
                    type="button"
                    onClick={() => handleSwapTokenTo(token)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      swapTo === token
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {token}
                  </button>
                )
              ))}
            </div>
            <input
              type="number"
              value={toAmount}
              onChange={handleToAmountChange}
              placeholder="0.00"
              step="0.000001"
              min="0"
              className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              disabled={isSwapping}
            />
          </div>

          {/* Rate Display */}
          <div className="bg-secondary rounded-lg p-3 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Exchange Rate</span>
              <span>1 {swapFrom} = {exchangeRates[swapFrom][swapTo].toFixed(4)} {swapTo}</span>
            </div>
            {fromAmount && toAmount && (
              <div className="flex justify-between text-foreground mt-2">
                <span>You will get</span>
                <span className="font-medium">{toAmount} {swapTo}</span>
              </div>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-900">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm text-green-900 mb-2">{success}</p>
              {transactionHash && (
                <a
                  href={getExplorerTxUrl(transactionHash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-green-700 hover:underline font-medium"
                >
                  View on ArcScan Explorer →
                </a>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isSwapping || isLoading || !fromAmount || !toAmount || realBalance === 0}
            className="pill-button w-full text-white font-bold"
          >
            {isSwapping ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin">⏳</span>
                Swapping...
              </span>
            ) : fromAmount ? (
              <span className="flex items-center justify-center gap-2">
                <span>{swapFrom}</span>
                <span>→</span>
                <span>{swapTo}</span>
              </span>
            ) : (
              `Swap ${swapFrom} for ${swapTo}`
            )}
          </button>

          {fromAmount && realBalance > 0 && (
            <div className="text-xs text-muted-foreground text-center">
              Remaining after swap: <span className="font-semibold">{(realBalance - parseFloat(fromAmount)).toFixed(6)} {swapFrom}</span>
            </div>
          )}
        </form>
        </>
      )}
    </div>
  );
};

