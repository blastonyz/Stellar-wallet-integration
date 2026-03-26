import { Client } from '../../bindings/nft/src';
import { SOROBAN_CONFIG } from './config';
import { signWithFreighter } from './freighter';
import {
  rpc,
  Networks,
  Keypair,
  TransactionBuilder,
  BASE_FEE,
} from '@stellar/stellar-sdk';

export interface MintResult {
  success: boolean;
  tokenId?: number;
  transactionHash?: string;
  error?: string;
}

/**
 * Initialize the NFT client with user's public key
 */
export function createNFTClient(publicKey: string): Client {
  return new Client({
    contractId: SOROBAN_CONFIG.contractId,
    networkPassphrase: SOROBAN_CONFIG.networkPassphrase,
    rpcUrl: SOROBAN_CONFIG.rpcUrl,
    publicKey,
  });
}

/**
 * Mint a new NFT to a specified address using Freighter wallet
 * 
 * @param toAddress - The address that will receive the NFT
 * @param ownerPublicKey - The public key of the contract owner (from Freighter)
 * @returns MintResult with token ID and transaction hash
 */
export async function mintNFT(
  toAddress: string,
  ownerPublicKey: string
): Promise<MintResult> {
  try {
    // Create NFT client instance
    const client = createNFTClient(ownerPublicKey);

    // Build the transaction to award an item
    const tx = await client.award_item(
      { to: toAddress },
      {
        fee: BASE_FEE,
        timeoutInSeconds: 30,
      }
    );

    // Simulate the transaction first to check for errors
    const simulated = await tx.simulate();

    // Build and prepare the transaction for signing
    const builtTx = simulated.built;

    if (!builtTx) {
      throw new Error('Failed to build transaction');
    }

    // Sign with Freighter
    const signedXDR = await signWithFreighter(
      builtTx.toXDR(),
      SOROBAN_CONFIG.networkPassphrase
    );

    // Send the signed transaction
    const server = new rpc.Server(SOROBAN_CONFIG.rpcUrl);
    const transactionToSubmit = TransactionBuilder.fromXDR(
      signedXDR,
      SOROBAN_CONFIG.networkPassphrase
    );

    const response = await server.sendTransaction(transactionToSubmit);

    // Wait for the transaction to be confirmed
    if (response.status === 'PENDING') {
      let getResponse = await server.getTransaction(response.hash);
      
      // Poll for transaction status
      while (getResponse.status === 'NOT_FOUND') {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        getResponse = await server.getTransaction(response.hash);
      }

      if (getResponse.status === 'SUCCESS') {
        // Extract the token ID from the result
        const result = simulated.result;
        const tokenId = result as number;

        return {
          success: true,
          tokenId,
          transactionHash: response.hash,
        };
      } else {
        throw new Error(`Transaction failed: ${getResponse.status}`);
      }
    } else {
      throw new Error(`Transaction submission failed: ${response.status}`);
    }
  } catch (error) {
    console.error('Error minting NFT:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

/**
 * Get the current token ID counter (for sequential minting)
 */
export async function getCurrentTokenCount(publicKey: string): Promise<number> {
  try {
    const client = createNFTClient(publicKey);
    // This would require a read method on the contract
    // For now, return 0 as a placeholder
    return 0;
  } catch (error) {
    console.error('Error getting token count:', error);
    return 0;
  }
}
