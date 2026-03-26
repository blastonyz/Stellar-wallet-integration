import {
  requestAccess,
  getAddress,
  signTransaction,
} from '@stellar/freighter-api';

export interface FreighterWallet {
  publicKey: string;
  isConnected: boolean;
}

/**
 * Connect to Freighter wallet - uses requestAccess for v6.0.1+
 */
export async function connectFreighter(): Promise<FreighterWallet> {
  try {
    const result = await requestAccess();
    
    if (result.error) {
      throw new Error(result.error.message || 'Failed to connect to Freighter');
    }
    
    return {
      publicKey: result.address,
      isConnected: true,
    };
  } catch (error) {
    console.error('Error connecting to Freighter:', error);
    throw error;
  }
}

/**
 * Sign a transaction using Freighter wallet
 */
export async function signWithFreighter(
  transactionXDR: string,
  networkPassphrase: string
): Promise<string> {
  try {
    const result = await signTransaction(transactionXDR, {
      networkPassphrase,
    });
    
    if (result.error) {
      throw new Error(`Failed to sign transaction: ${result.error}`);
    }
    
    return result.signedTxXdr;
  } catch (error) {
    console.error('Error signing transaction with Freighter:', error);
    throw error;
  }
}

/**
 * Check if Freighter wallet is available
 * Simplified check - Freighter API handles the rest
 */
export function isFreighterAvailable(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  // The @stellar/freighter-api package handles detection
  // Just return true in browser environment
  return true;
}


