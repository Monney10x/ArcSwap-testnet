'use client';

import React, { useState, useEffect } from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { claimFromFaucet, getFaucetStatus, getExplorerTxUrl } from '@/lib/web3';
import { FAUCET_URL } from '@/lib/network';
import { Button } from '@/components/ui/button';

export const FaucetCard: React.FC = () => {
  const { address, isConnected, isCorrectChain, refreshBalance } = useWeb3();
  const [isClaiming, setIsClaiming] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [faucetBalance, setFaucetBalance] = useState('0');
  const [canClaim, setCanClaim] = useState(false);
  const [nextClaimTime, setNextClaimTime] = useState(0);
  const [lastClaimTx, setLastClaimTx] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [claimTxHash, setClaimTxHash] = useState<string | null>(null);

  // Fetch faucet status
  useEffect(() => {
    if (isConnected && address) {
      loadFaucetStatus();
      // Refresh every 30 seconds
      const interval = setInterval(loadFaucetStatus, 30000);
      return () => clearInterval(interval);
    }
  }, [isConnected, address]);

  const loadFaucetStatus = async () => {
    if (!address) return;
    
    setIsLoading(true);
    try {
      const status = await getFaucetStatus(address);
      setFaucetBalance(status.balance);
      setCanClaim(status.canClaim);
      setNextClaimTime(status.nextClaimTime);
      setLastClaimTx(status.lastClaimTx);
    } catch (err: any) {
      console.log('[v0] Failed to load faucet status:', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClaimTokens = async () => {
    if (!isConnected || !address) {
      setError('Please connect your wallet first');
      return;
    }

    if (!isCorrectChain) {
      setError('Please switch to Arc Testnet');
      return;
    }

    if (!canClaim) {
      const waitTime = Math.ceil((nextClaimTime - Date.now()) / 1000 / 60);
      setError(`You can claim again in ${waitTime} minutes`);
      return;
    }

    setIsClaiming(true);
    setError(null);
    setSuccess(null);

    try {
      console.log('[v0] Claiming faucet tokens for:', address);
      const result = await claimFromFaucet(address);
      
      setClaimTxHash(result.txHash);
      setSuccess(`Successfully claimed 1000 USDC! Transaction: ${result.txHash.slice(0, 10)}...`);
      setCanClaim(false);
      
      // Refresh balance after claiming
      await refreshBalance();
      await loadFaucetStatus();
    } catch (err: any) {
      setError(err.message || 'Failed to claim tokens');
      console.error('[v0] Claim error:', err);
    } finally {
      setIsClaiming(false);
    }
  };

  const formatTime = (timestamp: number) => {
    if (!timestamp) return 'Ready to claim';
    const now = Date.now();
    if (timestamp <= now) return 'Ready to claim';
    const diffMs = timestamp - now;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${diffHours}h ${diffMins}m`;
  };

  return (
    <div className="bg-white border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Get Testnet Tokens</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Claim real USDC tokens from the Arc Testnet faucet
          </p>
        </div>
        <div className="text-2xl">💧</div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-900">
            <strong>Status:</strong> Real Arc Testnet Faucet - Live Token Distribution
          </p>
        </div>

        {!isConnected ? (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-sm text-amber-900">
              Connect your wallet to claim tokens
            </p>
          </div>
        ) : !isCorrectChain ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-900">
              Please switch to Arc Testnet to proceed
            </p>
          </div>
        ) : (
          <>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm text-green-900">
                <strong>Wallet:</strong> {address?.slice(0, 10)}...{address?.slice(-8)}
              </p>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <p className="text-sm text-purple-900">
                <strong>Faucet Balance:</strong> {isLoading ? 'Loading...' : faucetBalance} USDC
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <p className="text-sm text-gray-900">
                <strong>Next Claim:</strong> {formatTime(nextClaimTime)}
              </p>
            </div>

            {lastClaimTx && (
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                <p className="text-sm text-indigo-900">
                  <strong>Last Claim:</strong>{' '}
                  <a
                    href={getExplorerTxUrl(lastClaimTx)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-700 hover:underline"
                  >
                    {lastClaimTx.slice(0, 10)}...
                  </a>
                </p>
              </div>
            )}
          </>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-900">{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-sm text-green-900">{success}</p>
            {claimTxHash && (
              <a
                href={getExplorerTxUrl(claimTxHash)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-700 hover:underline text-xs mt-2 inline-block"
              >
                View on ArcScan →
              </a>
            )}
          </div>
        )}
      </div>

      <div className="space-y-2 mb-4">
        <p className="text-xs text-muted-foreground font-semibold">How it works:</p>
        <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
          <li>Connect your wallet (MetaMask, OKX, or Rabby)</li>
          <li>Switch to Arc Testnet network</li>
          <li>Click "Claim 1000 USDC" below</li>
          <li>Tokens will be sent to your wallet in seconds</li>
          <li>Check balance and transaction on ArcScan</li>
        </ol>
      </div>

      <div className="space-y-3">
        <Button
          onClick={handleClaimTokens}
          disabled={!isConnected || !isCorrectChain || !canClaim || isClaiming}
          className="w-full gap-2"
        >
          {isClaiming ? (
            <>
              <span className="animate-spin">⏳</span>
              Claiming...
            </>
          ) : !isConnected ? (
            '💧 Connect Wallet to Claim'
          ) : !isCorrectChain ? (
            '💧 Switch to Arc Testnet'
          ) : !canClaim ? (
            `💧 Claim Available in ${formatTime(nextClaimTime)}`
          ) : (
            '💧 Claim 1000 USDC'
          )}
        </Button>

        <a
          href={FAUCET_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full px-4 py-2 text-center font-medium text-primary bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded transition-colors"
        >
          🔗 Official Circle Faucet
        </a>
      </div>

      <p className="text-xs text-muted-foreground mt-4">
        Official faucet: <code className="bg-muted px-2 py-1 rounded text-xs">faucet.circle.com</code>
        <br />
        Claim limit: 1000 USDC per wallet every 24 hours
      </p>
    </div>
  );
};
