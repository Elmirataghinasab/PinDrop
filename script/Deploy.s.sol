// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script} from "forge-std/Script.sol";
import {NFTCollection} from "../src/NFTCollection.sol";

contract Deploy is Script {
    function run() external returns (NFTCollection nft) {
        string memory name = vm.envOr("COLLECTION_NAME", string("MyCollection"));
        string memory symbol = vm.envOr("COLLECTION_SYMBOL", string("MCN"));

        vm.startBroadcast();
        nft = new NFTCollection(name, symbol);
        vm.stopBroadcast();
    }
}
