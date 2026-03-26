import { Networks } from '@stellar/stellar-sdk';

export const SOROBAN_CONFIG = {
  networkPassphrase: Networks.TESTNET,
  rpcUrl: 'https://soroban-testnet.stellar.org',
  contractId: process.env.NEXT_PUBLIC_NFT_CONTRACT_ID || '',
};

export const NETWORK_CONFIG = {
  testnet: {
    networkPassphrase: Networks.TESTNET,
    rpcUrl: 'https://soroban-testnet.stellar.org',
  },
  mainnet: {
    networkPassphrase: Networks.PUBLIC,
    rpcUrl: 'https://soroban-mainnet.stellar.org',
  },
};
