const pinataa=require("pinata-web3")
require('dotenv').config();
const { ethers } = require("ethers");
const contractABI=require("./abi.json");
const hashs=require("./hashs.json")




const provider = new ethers.providers.JsonRpcProvider(
  'PROVIDER_URI'
);
const wallet = new ethers.Wallet("WALLET_PRIVATE_KEY", provider);
const contractAddress = "CONTRACT_ADDRESS";
const nftContract = new ethers.Contract(contractAddress, contractABI, wallet);


  async function mintNFT() {

    try {
        for(let i=0;i<hashs.length;i++){
              const singleNFT=hashs[i].ipfsHash;
              console.log(singleNFT)
                console.log("Minting NFT...");       
                const tx = await nftContract.mintNFT(singleNFT);
                console.log("Transaction sent! Waiting for confirmation...");
                await tx.wait();
                console.log(`NFT Minted! Transaction Hash: ${tx.hash}`);
        }
      } catch (error) {
        console.error(`Failed to mint. ${error.message}`);
    }
}

mintNFT().then(() => process.exit(0))
.catch((error) => {
    console.error(error);
    process.exit(1);
});
