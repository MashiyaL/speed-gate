// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;
import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract NFT is ERC1155, Ownable {
    string public baseURI;
    string public name;
    string public symbol;
    uint256 public mintPrice = 0.002 ether;
    mapping(uint256 => uint256) public totalSupply;

    constructor(string memory _baseURI) ERC1155(_baseURI) Ownable(msg.sender) {
        baseURI = _baseURI;
        name = "SpeedGate";
        symbol = "SGT";
    }

    function uri(uint256 tokenId) public view override returns (string memory) {
        return string(abi.encodePacked(baseURI, Strings.toString(tokenId)));
    }

    function mint(uint256 tokenId) public payable {
        require(tokenId <= 2, "Invalid token ID");
        require(msg.value >= mintPrice, "Insufficient payment");
        _mint(msg.sender, tokenId, 1, "");
        totalSupply[tokenId]++;
    }

    function withdraw() public onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}