// Mints one NFT per entry in metadata/hashes.json, using ipfs://<CID> as the token URI.
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { ethers } = require("ethers");
const contractABI = require("../abi.json");

const { RPC_URL, PRIVATE_KEY, CONTRACT_ADDRESS } = process.env;
const HASHES_FILE = path.join(__dirname, "..", "metadata", "hashes.json");

async function main() {
  if (!RPC_URL || !PRIVATE_KEY || !CONTRACT_ADDRESS) {
    throw new Error("Set RPC_URL, PRIVATE_KEY and CONTRACT_ADDRESS in .env");
  }
  if (!fs.existsSync(HASHES_FILE)) {
    throw new Error(`Missing ${HASHES_FILE}. Run "npm run upload" first.`);
  }

  const hashes = JSON.parse(fs.readFileSync(HASHES_FILE, "utf8"));
  const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
  const nftContract = new ethers.Contract(CONTRACT_ADDRESS, contractABI, wallet);

  for (const { name, ipfsHash } of hashes) {
    const uri = `ipfs://${ipfsHash}`;
    console.log(`Minting "${name}" -> ${uri}`);
    const tx = await nftContract.mintNFT(uri);
    await tx.wait();
    console.log(`  minted, tx: ${tx.hash}`);
  }

  console.log(`Done: ${hashes.length} NFTs minted.`);
}

main().catch((error) => {
  console.error(`Failed to mint: ${error.message}`);
  process.exit(1);
});
