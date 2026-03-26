'use client';

import { useState } from 'react';
import { connectFreighter, isFreighterAvailable } from '@/lib/soroban/freighter';
import { mintNFT } from '@/lib/soroban/nft-client';

interface MintNFTFormProps {
  onSuccess?: (tokenId: number, txHash: string) => void;
}

export default function MintNFTForm({ onSuccess }: MintNFTFormProps) {
  const [walletConnected, setWalletConnected] = useState(false);
  const [publicKey, setPublicKey] = useState('');
  const [toAddress, setToAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleConnectWallet = async () => {
    try {
      setError('');
      
      if (!isFreighterAvailable()) {
        setError('Freighter wallet is not installed. Please install it from https://www.freighter.app/');
        return;
      }

      const wallet = await connectFreighter();
      setPublicKey(wallet.publicKey);
      setWalletConnected(true);
      setSuccess('Wallet connected successfully!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect wallet');
    }
  };

  const handleMintNFT = async () => {
    try {
      setError('');
      setSuccess('');
      setLoading(true);

      if (!walletConnected || !publicKey) {
        setError('Please connect your wallet first');
        return;
      }

      if (!toAddress) {
        setError('Please enter a recipient address');
        return;
      }

      // Mint directly from the client (Freighter must run in browser)
      const result = await mintNFT(toAddress, publicKey);

      if (result.success && result.tokenId !== undefined && result.transactionHash) {
        setSuccess(`NFT minted successfully! Token ID: ${result.tokenId}, TX: ${result.transactionHash}`);
        setToAddress('');

        if (onSuccess) {
          onSuccess(result.tokenId, result.transactionHash);
        }
      } else {
        setError(result.error || 'Failed to mint NFT');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while minting');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Mint NFT - Game Item
      </h2>

      {/* Wallet Connection */}
      <div className="mb-6">
        {!walletConnected ? (
          <button
            onClick={handleConnectWallet}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            Connect Freighter Wallet
          </button>
        ) : (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <p className="text-sm font-medium text-green-800 dark:text-green-200">
              Wallet Connected
            </p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1 font-mono break-all">
              {publicKey}
            </p>
          </div>
        )}
      </div>

      {/* Mint Form */}
      {walletConnected && (
        <div className="space-y-4">
          <div>
            <label
              htmlFor="toAddress"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Recipient Address
            </label>
            <input
              type="text"
              id="toAddress"
              value={toAddress}
              onChange={(e) => setToAddress(e.target.value)}
              placeholder="GABC..."
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              disabled={loading}
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Enter the Stellar address that will receive the NFT
            </p>
          </div>

          <button
            onClick={handleMintNFT}
            disabled={loading || !toAddress}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Minting...
              </span>
            ) : (
              'Mint NFT'
            )}
          </button>
        </div>
      )}

      {/* Status Messages */}
      {error && (
        <div className="mt-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      {success && (
        <div className="mt-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <p className="text-sm text-green-800 dark:text-green-200">{success}</p>
        </div>
      )}
    </div>
  );
}
