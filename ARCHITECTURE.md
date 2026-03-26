# Project Overview

## Architecture

This front-end follows a modular architecture pattern:

```
Browser (UI)
    ↓
MintNFTForm Component
    ↓
API Route (/api/nft/mint)
    ↓
nft-client.ts (Business Logic)
    ↓
Client (Generated Bindings)
    ↓
Freighter Wallet → Signs Transaction
    ↓
Soroban RPC (Testnet)
    ↓
Smart Contract (GameItem NFT)
```

## Key Components

### 1. **TypeScript Bindings** (`bindings/nft/`)
Auto-generated from contract WASM. Provides type-safe client interface.

### 2. **Soroban Client** (`lib/soroban/nft-client.ts`)
- Creates contract client instances
- Builds and submits transactions
- Handles transaction confirmation

### 3. **Freighter Integration** (`lib/soroban/freighter.ts`)
- Connects to user's wallet
- Retrieves public keys
- Signs transactions

### 4. **API Layer** (`app/api/nft/mint/route.ts`)
- Validates input
- Calls minting logic
- Returns structured responses

### 5. **UI Component** (`components/nft/MintNFTForm.tsx`)
- User interface for minting
- Wallet connection
- Transaction status display

## Data Flow: Minting an NFT

1. User clicks "Connect Wallet"
   - `MintNFTForm` → `connectFreighter()`
   - Freighter returns public key
   - UI updates with connected state

2. User enters recipient address and clicks "Mint NFT"
   - `MintNFTForm` → POST `/api/nft/mint`
   - API validates addresses

3. API calls minting logic
   - `mintNFT(toAddress, ownerPublicKey)`
   - Creates NFT client with owner's key
   - Builds transaction calling `award_item`

4. Transaction signing
   - Built transaction XDR sent to Freighter
   - User approves in wallet
   - Freighter returns signed XDR

5. Submission and confirmation
   - Signed transaction sent to RPC
   - Polls for confirmation
   - Returns token ID and transaction hash

6. Success feedback
   - API returns result to component
   - UI displays success message with token ID

## Security Considerations

- **Client-side signing**: All signing happens in Freighter wallet, secrets never leave user's browser
- **Owner validation**: Contract enforces that only the owner can mint
- **Input validation**: API validates Stellar address format
- **Network isolation**: Testnet and mainnet are completely separate

## Extending the Application

### Adding New Contract Methods

1. Add method to Soroban contract
2. Rebuild and redeploy contract
3. Regenerate bindings:
   ```bash
   npx @stellar/stellar-sdk generate --wasm ../path/to/contract.wasm --output-dir ./bindings/nft --overwrite
   ```
4. Create wrapper function in `nft-client.ts`
5. Create API endpoint if needed
6. Update UI component

### Example: Adding a Transfer Method

1. In `nft-client.ts`:
```typescript
export async function transferNFT(
  tokenId: number,
  from: string,
  to: string,
  ownerPublicKey: string
): Promise<TransferResult> {
  const client = createNFTClient(ownerPublicKey);
  const tx = await client.transfer_from({ from, to, token_id: tokenId });
  // ... rest of transaction handling
}
```

2. Create `/api/nft/transfer/route.ts`

3. Add UI component for transfers

## Environment Variables

- `NEXT_PUBLIC_NFT_CONTRACT_ID`: The deployed contract address
  - Must start with 'C'
  - Required for all contract interactions
  - Different for testnet and mainnet

## Debugging

Enable verbose logging:
```typescript
// In nft-client.ts
console.log('Built transaction:', builtTx);
console.log('Signed XDR:', signedXDR);
console.log('Response:', response);
```

View transactions on Stellar Expert:
- Testnet: https://stellar.expert/explorer/testnet
- Mainnet: https://stellar.expert/explorer/public

## Performance Optimizations

- Transaction simulation catches errors before signing
- Polling interval: 1 second (configurable)
- Client-side validation reduces failed transactions
- Bindings provide compile-time type checking

## Future Enhancements

- [ ] Batch minting support
- [ ] NFT metadata display
- [ ] Transfer interface
- [ ] Burn functionality
- [ ] Owner management
- [ ] Event logging and history
- [ ] IPFS integration for metadata
- [ ] Wallet balance display
