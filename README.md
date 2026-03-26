# Soroban NFT Front-End

A Next.js application for minting NFTs on the Stellar blockchain using Soroban smart contracts.

## Features

- 🎨 Mint GameItem NFTs directly from the browser
- 👛 Freighter wallet integration
- ⚡ TypeScript bindings auto-generated from contract WASM
- 🎯 Soroban Testnet support
- 💅 Modern UI with Tailwind CSS

## Project Structure

```
soroban-nft-front/
├── app/
│   ├── api/
│   │   └── nft/
│   │       └── mint/
│   │           └── route.ts          # API endpoint for minting NFTs
│   ├── layout.tsx
│   └── page.tsx                      # Main page with MintNFTForm
├── bindings/
│   └── nft/                          # Auto-generated TypeScript bindings
│       └── src/
│           ├── client.ts             # NFT contract client
│           └── types.ts              # Contract types
├── components/
│   └── nft/
│       └── MintNFTForm.tsx           # UI component for minting
├── lib/
│   └── soroban/
│       ├── config.ts                 # Soroban network configuration
│       ├── freighter.ts              # Freighter wallet integration
│       └── nft-client.ts             # NFT minting logic
├── shim.js                           # Browser polyfills for Stellar SDK
└── .env.local                        # Environment variables (create from .env.local.example)
```

## Prerequisites

1. **Node.js** (v20 or later)
2. **Freighter Wallet** - [Install from freighter.app](https://www.freighter.app/)
3. **Deployed NFT Contract** on Stellar Testnet

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file from the example:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your deployed contract ID:

```env
NEXT_PUBLIC_NFT_CONTRACT_ID=CABC...XYZ
```

### 3. Deploy Your Contract (if not already deployed)

Navigate to your contract directory and deploy:

```bash
cd ../soroban-nft
stellar contract deploy \
  --wasm target/wasm32v1-none/release/nft.wasm \
  --source <YOUR_STELLAR_SECRET_KEY> \
  --network testnet
```

Save the returned contract ID and add it to `.env.local`.

### 4. Initialize the Contract

```bash
stellar contract invoke \
  --id <YOUR_CONTRACT_ID> \
  --source <YOUR_STELLAR_SECRET_KEY> \
  --network testnet \
  -- __constructor \
  --owner <YOUR_PUBLIC_KEY>
```

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Connect Wallet**: Click "Connect Freighter Wallet" to connect your Freighter wallet
2. **Enter Recipient**: Enter the Stellar address that will receive the NFT
3. **Mint NFT**: Click "Mint NFT" and approve the transaction in Freighter
4. **Success**: Once confirmed, you'll see the minted token ID and transaction hash

## Regenerating Bindings

If you update your Soroban contract, regenerate the TypeScript bindings:

```bash
npx @stellar/stellar-sdk generate \
  --wasm ../soroban-nft/target/wasm32v1-none/release/nft.wasm \
  --output-dir ./bindings/nft \
  --contract-name game-item \
  --overwrite
```

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Styling
- **@stellar/stellar-sdk** - Stellar SDK and contract bindings
- **@stellar/freighter-api** - Freighter wallet integration
- **Soroban** - Smart contract platform

## Contract Methods

The `GameItem` NFT contract exposes the following method:

### `award_item(to: Address) -> u32`

Awards a new NFT to the specified address. Returns the token ID.

- **Requires**: Owner signature (only the contract owner can mint)
- **Returns**: Token ID (sequential)

## API Endpoints

### POST `/api/nft/mint`

Mint a new NFT.

**Request Body:**
```json
{
  "toAddress": "GABC...XYZ",
  "ownerPublicKey": "GDEF...ABC"
}
```

**Response:**
```json
{
  "success": true,
  "tokenId": 1,
  "transactionHash": "abc123...",
  "message": "Successfully minted NFT #1"
}
```

## Troubleshooting

### "Freighter wallet is not installed"
Install Freighter from [freighter.app](https://www.freighter.app/)

### "Contract ID not set"
Make sure you've set `NEXT_PUBLIC_NFT_CONTRACT_ID` in `.env.local`

### Transaction fails
- Ensure you're connected to Stellar Testnet in Freighter
- Make sure the connected wallet is the contract owner
- Check that you have sufficient XLM for transaction fees

## License

MIT

## Resources

- [Stellar Documentation](https://developers.stellar.org/)
- [Soroban Documentation](https://soroban.stellar.org/)
- [Freighter Wallet](https://www.freighter.app/)
- [Stellar Laboratory](https://laboratory.stellar.org/)

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
