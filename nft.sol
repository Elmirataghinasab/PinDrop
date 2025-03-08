// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;


import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NFTCollection is ERC721URIStorage, Ownable {
    uint256 internal _tokenId;

    ////name of collection and symbol is upto you
    constructor() ERC721("MyCollection", "MCN") Ownable(msg.sender) {}

    function mintNFT(string memory metadataURI) public onlyOwner {
        _tokenId ++;
        _safeMint(owner(), _tokenId);
        _setTokenURI(_tokenId, metadataURI); 
        
    }
    
}