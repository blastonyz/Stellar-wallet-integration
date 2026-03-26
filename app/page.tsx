'use client';


import MintNFTForm from "@/components/nft/MintNFTForm";
import ConnectFreighterButton from "@/components/wallet/ConnectFreighterButton";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 font-sans">
      <main className="flex min-h-screen w-full max-w-5xl flex-col items-center justify-center py-16 px-4 sm:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Soroban NFT Minter
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Mint Game Items on Stellar Testnet
          </p>
        </div>
        <div className="mb-8">
          <ConnectFreighterButton />
        </div>
        <MintNFTForm
          onSuccess={(tokenId, txHash) => {
            console.log(`NFT #${tokenId} minted successfully!`);
            console.log(`Transaction: ${txHash}`);
          }}
        />
      </main>
    </div>
  );
}

