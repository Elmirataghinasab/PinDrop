// Uploads every entry of metadata/metadata.json to IPFS through Pinata and
// saves the resulting CIDs to metadata/hashes.json (used by mintNFT.js).
require("dotenv").config();
const axios = require("axios");
const fs = require("fs");
const path = require("path");

const { PINATA_API_KEY, PINATA_SECRET_API_KEY } = process.env;
const INPUT_FILE = path.join(__dirname, "..", "metadata", "metadata.json");
const OUTPUT_FILE = path.join(__dirname, "..", "metadata", "hashes.json");

async function uploadToPinata(metadata, name) {
  const res = await axios.post(
    "https://api.pinata.cloud/pinning/pinJSONToIPFS",
    { pinataMetadata: { name }, pinataContent: metadata },
    {
      headers: {
        "Content-Type": "application/json",
        pinata_api_key: PINATA_API_KEY,
        pinata_secret_api_key: PINATA_SECRET_API_KEY,
      },
    }
  );
  return res.data.IpfsHash;
}

async function main() {
  if (!PINATA_API_KEY || !PINATA_SECRET_API_KEY) {
    throw new Error("Set PINATA_API_KEY and PINATA_SECRET_API_KEY in .env");
  }
  if (!fs.existsSync(INPUT_FILE)) {
    throw new Error(`Missing ${INPUT_FILE}. Copy metadata/metadata.example.json to start.`);
  }

  const items = JSON.parse(fs.readFileSync(INPUT_FILE, "utf8"));
  const uploaded = [];

  for (let i = 0; i < items.length; i++) {
    const fileName = `metadata_${i + 1}.json`;
    try {
      const ipfsHash = await uploadToPinata(items[i], fileName);
      console.log(`Uploaded ${fileName}: ${ipfsHash}`);
      uploaded.push({ name: items[i].name, ipfsHash });
      // Save after every upload so progress isn't lost if a later one fails.
      fs.writeFileSync(OUTPUT_FILE, JSON.stringify(uploaded, null, 2));
    } catch (error) {
      console.error(`Error uploading ${fileName}:`, error.response?.data || error.message);
    }
  }

  console.log(`Done: ${uploaded.length}/${items.length} uploaded. Saved to ${OUTPUT_FILE}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
