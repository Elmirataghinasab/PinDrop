const axios = require('axios');
const fs = require('fs');
//add your metadata file that includes metadata information like picture of nft and ...
//const metadata=require("./metadata.json")



const PINATA_API_KEY = "API-PINATA";
const PINATA_SECRET_API_KEY = 'PINATA_SECREAT_API';
const OUTPUT_FILE="hashes.json";
const nftMetadataArray1 = metadata;

async function uploadToPinata(metadata, name) {
    const url = `https://api.pinata.cloud/pinning/pinJSONToIPFS`;

    const body = {
        pinataMetadata: { name: name },
        pinataContent: metadata
    };

    try {
        const res = await axios.post(url, body, {
            headers: {
                'Content-Type': 'application/json',
                'pinata_api_key': PINATA_API_KEY,
                'pinata_secret_api_key': PINATA_SECRET_API_KEY
            }
        });

        console.log(`Uploaded ${name}: ${res.data.IpfsHash}`);
        
        return res.data.IpfsHash;
    } catch (error) {
        console.error(`Error uploading ${name}:`, error.response?.data || error.message);
    }
}

async function uploadMetadataArray(nftMetadataArray) {
    let uploadedHashes = [];

    for (let i = 0; i < nftMetadataArray.length; i++) {
        const metadata = nftMetadataArray[i];
        const fileName = `metadata_${i + 1}.json`;
        const ipfsHash = await uploadToPinata(metadata, fileName);

        if (ipfsHash) {
            uploadedHashes.push({
                name: metadata.name,
                ipfsHash: ipfsHash
            });
           //adds namr and ipfs hash to hashes.json
            fs.writeFileSync(OUTPUT_FILE, JSON.stringify(uploadedHashes, null, 2));
        }
    }

    console.log(`All metadata uploaded! Saved in ${OUTPUT_FILE}`);
}
//calling the main function
uploadMetadataArray(metadata);
