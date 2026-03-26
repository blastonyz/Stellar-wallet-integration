#!/bin/bash

# Install soroban-cli if not already installed
if ! command -v soroban &> /dev/null; then
    echo "Installing soroban-cli compatible with SDK 23.5.1..."
    cargo install --locked soroban-cli@23.5.1
fi

# Paths
WASM_PATH="../soroban-nft/target/wasm32v1-none/release/nft.wasm"
OUTPUT_DIR="./bindings/nft-contract"
CONTRACT_ID="CDUMMYCONTRACTIDDUMMYCONTRACTIDDUMMYCONTRACTIDU"

# Generate TypeScript bindings
echo "Generating TypeScript bindings..."
soroban contract bindings typescript \
  --wasm "$WASM_PATH" \
  --output-dir "$OUTPUT_DIR" \
  --contract-id "$CONTRACT_ID" \
  --overwrite

echo "Bindings generated successfully in $OUTPUT_DIR"
echo ""
echo "Next steps:"
echo "1. Deploy your contract to get a real contract ID"
echo "2. Update the contract ID in your code"
echo "3. Install the generated bindings: npm install"
