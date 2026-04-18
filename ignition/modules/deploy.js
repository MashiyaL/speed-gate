const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("SpeedGate", (m) => {
  const baseURI = "ipfs://bafybeihxpkdpkmtmh6c4c5eyvbhsapmhtonhbzlbxbz5q5sk4/";

  const nft = m.contract("NFT", [baseURI]);

  return { nft };
});