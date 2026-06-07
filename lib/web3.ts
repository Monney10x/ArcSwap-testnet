import { ethers } from 'ethers';
import { ARC_TESTNET, RPC_URL, USDC_TOKEN } from './network';

// Get provider
export const getProvider = () => {
  return new ethers.JsonRpcProvider(RPC_URL);
};

// Get signer from window.ethereum
export const getSigner = async () => {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed');
  }
  const provider = new ethers.BrowserProvider(window.ethereum);
  return provider.getSigner();
};

// Check if wallet is connected
export const isWalletConnected = async (): Promise<string | null> => {
  if (typeof window === 'undefined' || !window.ethereum) return null;
  
  try {
    const accounts = await window.ethereum.request({
      method: 'eth_accounts',
    }) as string[];
    
    return accounts.length > 0 ? accounts[0] : null;
  } catch (error) {
    console.log('[v0] Wallet connection check: No wallet provider available');
    return null;
  }
};

// Connect wallet
export const connectWallet = async (): Promise<string> => {
  if (typeof window === 'undefined') {
    throw new Error('This application requires a browser environment');
  }

  if (!window.ethereum) {
    throw new Error('MetaMask or another Web3 wallet is not installed. Please install MetaMask to continue.');
  }

  try {
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts',
    }) as string[];

    if (!accounts.length) {
      throw new Error('No accounts found');
    }

    // Automatically add Arc Testnet network after wallet connection
    await addArcNetwork();

    return accounts[0];
  } catch (error: any) {
    // User rejection is expected - don't log it as an error
    if (error.code === 4001) {
      throw new Error('Connection request was cancelled');
    }
    // Only log unexpected errors
    if (error.message && !error.message.includes('cancelled') && !error.message.includes('rejected')) {
      console.error('[v0] Connect wallet error:', error.message);
    }
    throw new Error(error.message || 'Failed to connect wallet');
  }
};

// Add Arc Testnet network to wallet
export const addArcNetwork = async (): Promise<void> => {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('Web3 provider not available');
  }

  try {
    await window.ethereum.request({
      method: 'wallet_addEthereumChain',
      params: [
        {
          chainId: '0x' + ARC_TESTNET.id.toString(16),
          chainName: ARC_TESTNET.name,
          rpcUrls: [ARC_TESTNET.rpcUrls.default.http[0]],
          blockExplorerUrls: [ARC_TESTNET.blockExplorers.default.url],
          nativeCurrency: ARC_TESTNET.nativeCurrency,
        },
      ],
    });
  } catch (error: any) {
    // If network already exists (error code 4902), just continue silently
    if (error.code !== 4902) {
      console.warn('[v0] Network add warning:', error.message);
    }
  }
};

// Switch to Arc Testnet
export const switchToArcTestnet = async (): Promise<void> => {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('Web3 provider not available');
  }

  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: '0x' + ARC_TESTNET.id.toString(16) }],
    });
  } catch (error: any) {
    // If network doesn't exist, add it
    if (error.code === 4902) {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [
          {
            chainId: '0x' + ARC_TESTNET.id.toString(16),
            chainName: ARC_TESTNET.name,
            rpcUrls: [ARC_TESTNET.rpcUrls.default.http[0]],
            blockExplorerUrls: [ARC_TESTNET.blockExplorers.default.url],
            nativeCurrency: ARC_TESTNET.nativeCurrency,
          },
        ],
      });
    } else if (error.code === 4001) {
      // User rejected - don't throw, just return silently
      return;
    } else {
      throw new Error(error.message || 'Failed to switch network');
    }
  }
};

// Get current chain ID
export const getCurrentChainId = async (): Promise<number> => {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('Web3 provider not available');
  }

  try {
    const chainId = await window.ethereum.request({
      method: 'eth_chainId',
    }) as string;
    
    return parseInt(chainId, 16);
  } catch {
    throw new Error('Failed to get current chain ID');
  }
};

// Get USDC balance
export const getUSDCBalance = async (address: string): Promise<string> => {
  try {
    const provider = getProvider();
    
    // ERC-20 ABI for balanceOf
    const abi = ['function balanceOf(address owner) view returns (uint256)'];
    const contract = new ethers.Contract(USDC_TOKEN.address, abi, provider);
    
    const balance = await contract.balanceOf(address);
    return ethers.formatUnits(balance, USDC_TOKEN.decimals);
  } catch (error: any) {
    // Silently return 0 if balance check fails (common in preview)
    return '0';
  }
};

// Transfer USDC
export const transferUSDC = async (
  toAddress: string,
  amount: string
): Promise<string> => {
  try {
    const signer = await getSigner();
    
    // ERC-20 ABI for transfer
    const abi = [
      'function transfer(address to, uint256 amount) returns (bool)',
    ];
    
    const contract = new ethers.Contract(USDC_TOKEN.address, abi, signer);
    const amountInUnits = ethers.parseUnits(amount, USDC_TOKEN.decimals);
    
    const tx = await contract.transfer(toAddress, amountInUnits);
    const receipt = await tx.wait();
    
    return receipt?.hash || tx.hash;
  } catch (error: any) {
    // User rejection is expected - don't log errors
    if (error.code === 4001 || error.message?.includes('cancelled') || error.message?.includes('rejected')) {
      throw new Error('Transaction was cancelled');
    }
    throw new Error(error.message || 'Transfer failed');
  }
};

// Format address for display
export const formatAddress = (address: string): string => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

// Get explorer URL for transaction
export const getExplorerTxUrl = (txHash: string): string => {
  return `https://testnet.arcscan.app/tx/${txHash}`;
};
