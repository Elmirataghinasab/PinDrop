// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC721URIStorage, ERC721} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title NFTCollection
/// @notice Owner-only ERC721 collection where every token points to its own
///         metadata URI (for example `ipfs://<CID>` from Pinata).
contract NFTCollection is ERC721URIStorage, Ownable {
    uint256 private _tokenId;

    constructor(string memory name_, string memory symbol_) ERC721(name_, symbol_) Ownable(msg.sender) {}

    /// @notice Mints the next token to the owner and sets its metadata URI.
    /// @return tokenId The id of the new token (ids start at 1).
    function mintNFT(string memory metadataURI) external onlyOwner returns (uint256 tokenId) {
        tokenId = ++_tokenId;
        _safeMint(owner(), tokenId);
        _setTokenURI(tokenId, metadataURI);
    }

    /// @notice Number of tokens minted so far.
    function totalMinted() external view returns (uint256) {
        return _tokenId;
    }
}
