// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {NFTCollection} from "../src/NFTCollection.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IERC721Errors} from "@openzeppelin/contracts/interfaces/draft-IERC6093.sol";

contract NFTCollectionTest is Test {
    NFTCollection nft;
    address owner = makeAddr("owner");
    address alice = makeAddr("alice");

    string constant URI_1 = "ipfs://QmFirst";
    string constant URI_2 = "ipfs://QmSecond";

    function setUp() public {
        vm.prank(owner);
        nft = new NFTCollection("MyCollection", "MCN");
    }

    function test_Constructor_SetsNameSymbolOwner() public view {
        assertEq(nft.name(), "MyCollection");
        assertEq(nft.symbol(), "MCN");
        assertEq(nft.owner(), owner);
        assertEq(nft.totalMinted(), 0);
    }

    function test_Mint_GivesTokenToOwnerWithUri() public {
        vm.prank(owner);
        uint256 id = nft.mintNFT(URI_1);

        assertEq(id, 1);
        assertEq(nft.ownerOf(1), owner);
        assertEq(nft.balanceOf(owner), 1);
        assertEq(nft.tokenURI(1), URI_1);
        assertEq(nft.totalMinted(), 1);
    }

    function test_Mint_IdsIncrement() public {
        vm.startPrank(owner);
        nft.mintNFT(URI_1);
        uint256 second = nft.mintNFT(URI_2);
        vm.stopPrank();

        assertEq(second, 2);
        assertEq(nft.tokenURI(2), URI_2);
        assertEq(nft.balanceOf(owner), 2);
    }

    function test_RevertWhen_NonOwnerMints() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, alice));
        nft.mintNFT(URI_1);
    }

    function test_RevertWhen_QueryingNonexistentToken() public {
        vm.expectRevert(abi.encodeWithSelector(IERC721Errors.ERC721NonexistentToken.selector, 1));
        nft.tokenURI(1);
    }

    function test_MintedTokenIsTransferable() public {
        vm.prank(owner);
        nft.mintNFT(URI_1);

        vm.prank(owner);
        nft.transferFrom(owner, alice, 1);
        assertEq(nft.ownerOf(1), alice);
    }

    function test_NewOwnerCanMintAfterOwnershipTransfer() public {
        vm.prank(owner);
        nft.transferOwnership(alice);

        vm.prank(alice);
        nft.mintNFT(URI_1);
        assertEq(nft.ownerOf(1), alice);
    }

    function testFuzz_MintStoresAnyUri(string calldata uri) public {
        vm.prank(owner);
        uint256 id = nft.mintNFT(uri);
        assertEq(nft.tokenURI(id), uri);
    }

    function testFuzz_MintManyTracksCount(uint8 count) public {
        vm.startPrank(owner);
        for (uint256 i; i < count; i++) {
            nft.mintNFT(URI_1);
        }
        vm.stopPrank();
        assertEq(nft.totalMinted(), count);
        assertEq(nft.balanceOf(owner), count);
    }
}
