# Deployment Guide

This guide will help you deploy your NFT contract and set up the front-end.

## Prerequisites

- Stellar CLI installed
- Freighter wallet installed
- Testnet XLM (get from https://laboratory.stellar.org/#account-creator)

## Step 1: Build the Contract

```bash
cd ../soroban-nft
stellar contract build
```

This creates `target/wasm32v1-none/release/nft.wasm`

## Step 2: Deploy to Testnet

```bash
stellar contract deploy \
  --wasm target/wasm32v1-none/release/nft.wasm \
  --source <YOUR_STELLAR_SECRET_KEY> \
  --network testnet
```

Save the returned contract ID (starts with 'C').

## Step 3: Initialize the Contract

```bash
stellar contract invoke \
  --id <YOUR_CONTRACT_ID> \
  --source <YOUR_STELLAR_SECRET_KEY> \
  --network testnet \
  -- __constructor \
  --owner <YOUR_PUBLIC_KEY>
```

## Step 4: Configure Front-End

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Edit `.env.local` and add your contract ID:
   ```
   NEXT_PUBLIC_NFT_CONTRACT_ID=CABC...XYZ
   ```

## Step 5: Run the Application

```bash
npm run dev
```

Open http://localhost:3000

## Testing the Minting Flow

1. Click "Connect Freighter Wallet"
2. Approve the connection in Freighter
3. Enter a Stellar address to receive the NFT
4. Click "Mint NFT"
5. Approve the transaction in Freighter
6. Wait for confirmation

## Verifying on Stellar Expert

After minting, you can verify the transaction on Stellar Expert:

https://stellar.expert/explorer/testnet/contract/YOUR_CONTRACT_ID

## Troubleshooting

### "Contract ID not set"
Make sure you've created `.env.local` with the correct contract ID.

### "Unauthorized" error
Ensure the wallet you're using is the contract owner.

### Transaction timeout
The testnet may be slow. Wait a bit longer or try again.

### "Insufficient balance"
Make sure your wallet has enough XLM for transaction fees (minimum ~1 XLM).

## Production Deployment

For production (mainnet):

1. Deploy contract to mainnet
2. Update `.env.local` with mainnet contract ID
3. Update `lib/soroban/config.ts` to use mainnet:
   ```typescript
   networkPassphrase: Networks.PUBLIC,
   rpcUrl: 'https://soroban-mainnet.stellar.org',
   ```

## Contract Methods Available

- `award_item(to: Address) -> u32` - Mint a new NFT (owner only)

More methods can be added to the contract and will automatically appear in the generated bindings.
