import { NextRequest, NextResponse } from 'next/server';
import { mintNFT } from '@/lib/soroban/nft-client';

export interface MintNFTRequest {
  toAddress: string;
  ownerPublicKey: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: MintNFTRequest = await request.json();
    const { toAddress, ownerPublicKey } = body;

    // Validate input
    if (!toAddress || !ownerPublicKey) {
      return NextResponse.json(
        { error: 'Missing required fields: toAddress and ownerPublicKey' },
        { status: 400 }
      );
    }

    // Validate Stellar addresses (basic validation)
    if (!toAddress.startsWith('G') || toAddress.length !== 56) {
      return NextResponse.json(
        { error: 'Invalid toAddress format' },
        { status: 400 }
      );
    }

    if (!ownerPublicKey.startsWith('G') || ownerPublicKey.length !== 56) {
      return NextResponse.json(
        { error: 'Invalid ownerPublicKey format' },
        { status: 400 }
      );
    }

    // Call the mint function
    const result = await mintNFT(toAddress, ownerPublicKey);

    if (result.success) {
      return NextResponse.json({
        success: true,
        tokenId: result.tokenId,
        transactionHash: result.transactionHash,
        message: `Successfully minted NFT #${result.tokenId}`,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error || 'Failed to mint NFT',
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error',
      },
      { status: 500 }
    );
  }
}
