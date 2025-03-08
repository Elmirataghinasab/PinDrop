# 🖼️ NFT Minting & Metadata Upload Project

Welcome to the **NFT Minting & Metadata Upload Project**! This project enables users to mint NFTs and upload metadata seamlessly to the blockchain.

## 🚀 Features
- 🏗 Smart contract written in Solidity (`nft.sol`)
- ⛓️ Integration with Ethereum blockchain
- 📤 Metadata upload using `uploadMetadata.js`
- 🎨 NFT minting functionality via `mintNFT.js`
- 🔗 Compatible with IPFS & other storage solutions

## 📂 Project Structure
```
📁 project-folder
 ├── 📜 nft.sol            # Solidity smart contract for NFT minting
 ├── 📜 mintNFT.js         # Script to mint an NFT
 ├── 📜 uploadMetadata.js  # Script to upload metadata (this one is specific for pinata bridge)
 ├── 📜 README.md          # Project documentation (this file)
 ├── 📜 hashes.json        # To store ipfs hash and name of NFTs in the collection
 ├── 📜 abi.json           # to store abi of the nfts.sol contract
 ├── 📜 metadata.json      # Add it yourself as your collections Metadata
```

## 🛠️ Installation
Ensure you have **Node.js** and **npm** installed before proceeding.

1. Clone the repository:
   ```sh
   git clone https://github.com/Elmirataghinasab/NFT_Collection.git
   cd your-repo-name
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Set up environment variables (if required) in a `.env` file.

## 🎯 Usage
### Mint an NFT
Run the following command to mint an NFT:
```sh
node mintNFT.js
```

### Upload Metadata
To upload metadata, use:
```sh
node uploadMetadata.js
```

## 📜 Smart Contract
The NFT contract (`nft.sol`) is written in Solidity and can be deployed to Ethereum-compatible networks like **Ethereum, Polygon, Binance Smart Chain (BSC)**, etc.

## 🏗️ Deployment
You can deploy the smart contract using **Hardhat** or **Remix IDE** or **foundry**.

## 🛡 Security & Best Practices
- ✅ Use **.env** for storing private keys securely
- ✅ Ensure **gas optimization** for smart contract efficiency
- ✅ Use **OpenZeppelin** contracts for better security

## 📜 License
This project is licensed under the MIT License.

## 🤝 Contributing
Contributions are welcome! Feel free to fork this repository and submit pull requests.

## 📩 Contact
For any questions or inquiries, reach out via:
- 📧 Email: taghinasab8395@gmail.com
---
💙 **Star this repo** if you find it useful!

