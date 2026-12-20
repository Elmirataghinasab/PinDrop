# 📌 PinDrop

Upload your NFT metadata to IPFS with **Pinata**, then batch-mint the whole collection to an **ERC721** contract in one command.

PinDrop is a small end-to-end NFT pipeline:

1. **`NFTCollection.sol`**: an owner-only ERC721 contract (OpenZeppelin) where every token has its own metadata URI.
2. **`uploadMetadata.js`**: pins each metadata object to IPFS through Pinata and saves the returned CIDs.
3. **`mintNFT.js`**: reads those CIDs and mints one token per item, using `ipfs://<CID>` as the token URI.

## ✨ Features

- 🏗 ERC721 + `ERC721URIStorage` + `Ownable` (OpenZeppelin v5)
- 📤 Batch upload of metadata to IPFS via the Pinata API
- 🎨 Batch minting with `ipfs://` URIs that wallets and marketplaces can resolve
- 💾 Upload progress is saved after every item, so a failure doesn't lose earlier uploads
- 🔐 All keys and addresses come from `.env`, never from the code
- 🧪 Foundry test suite with unit and fuzz tests

## 📂 Project structure

```
├── src/NFTCollection.sol           # ERC721 contract
├── script/Deploy.s.sol             # Foundry deploy script
├── test/NFTCollection.t.sol        # Unit + fuzz tests
├── scripts/uploadMetadata.js       # Pin metadata to IPFS (Pinata)
├── scripts/mintNFT.js              # Mint one NFT per uploaded item
├── metadata/metadata.example.json  # Example metadata, copy to metadata.json
├── abi.json                        # Contract ABI used by mintNFT.js
└── .env.example                    # Environment variables template
```

## 🛠 Requirements

- [Node.js](https://nodejs.org/) 18+
- [Foundry](https://book.getfoundry.sh/getting-started/installation)
- A [Pinata](https://app.pinata.cloud/) account (API key + secret)
- An RPC URL and a funded wallet on the network you deploy to

## 🚀 Getting started

```bash
git clone --recurse-submodules https://github.com/Elmirataghinasab/PinDrop.git
cd PinDrop
npm install
forge build
cp .env.example .env   # then fill in your values
```

## 🧪 Run the tests

```bash
forge test
```

## 📦 Usage

**1. Deploy the contract**

```bash
source .env
forge script script/Deploy.s.sol --rpc-url $RPC_URL --private-key $PRIVATE_KEY --broadcast
```

The collection name and symbol come from `COLLECTION_NAME` and `COLLECTION_SYMBOL` in `.env`. Put the deployed address in `CONTRACT_ADDRESS`.

**2. Prepare your metadata**

```bash
cp metadata/metadata.example.json metadata/metadata.json
```

Edit `metadata/metadata.json`. Each item follows the standard [ERC721 metadata format](https://docs.opensea.io/docs/metadata-standards) (`name`, `description`, `image`, `attributes`). Upload your images to IPFS first and use their `ipfs://` links in `image`.

**3. Upload the metadata to IPFS**

```bash
npm run upload
```

This writes `metadata/hashes.json` with the name and CID of every item.

**4. Mint the collection**

```bash
npm run mint
```

Each item becomes a token owned by the contract owner, with `tokenURI = ipfs://<CID>`.

## 📜 Contract

| Function | Access | Description |
|---|---|---|
| `mintNFT(string metadataURI)` | owner | Mints the next token (ids start at 1) to the owner with the given URI, returns the id |
| `totalMinted()` | anyone | Number of tokens minted so far |
| `tokenURI(uint256 id)` | anyone | Metadata URI of a token |

Plus everything from ERC721 and `Ownable` (`transferFrom`, `transferOwnership`, ...).

## 🛡 Security notes

- Never commit `.env`. It's already in `.gitignore`.
- Use a separate wallet for deploying and minting, not your main one.
- Try everything on a testnet (for example Sepolia) before mainnet.

## 📄 License

MIT

## 📩 Contact

Made by [Elmira Taghinasab](https://github.com/Elmirataghinasab)
