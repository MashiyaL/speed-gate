require('dotenv').config();
const cors = require('cors');
const express = require('express');
const { ethers } = require('ethers');

const app = express();
app.use(cors({ origin: ['http://localhost:3000'] }));
app.use(express.json());

const PORT = 3001;
const CONTRACT_ADDRESS = "0x2aB3Da96B622F614dcFF6E873Fef33B9FE796253";
const RPC_URL = process.env.SEPOLIA_RPC_URL;

const ABI = [
  "function balanceOf(address account, uint256 id) view returns (uint256)",
  "function totalSupply(uint256 id) view returns (uint256)"
];

const provider = new ethers.JsonRpcProvider(RPC_URL);
const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);

// Step 1: Frontend requests a message to sign
app.get('/api/message', (req, res) => {
  const message = `Sign in to SpeedGate`;
  res.json({ message });
});

// Step 2: Frontend sends signed message, server checks NFT balance
app.post('/api/verify', async (req, res) => {
  const { message, signature } = req.body;
  if (!message || !signature) return res.status(400).json({ error: 'Missing fields' });

  try {
    const address = ethers.verifyMessage(message, signature);

    const [bal0, bal1, bal2] = await Promise.all([
      contract.balanceOf(address, 0),
      contract.balanceOf(address, 1),
      contract.balanceOf(address, 2),
    ]);

    if (bal0 > 0) return res.json({ access: true, page: 'porsche', address });
    if (bal1 > 0) return res.json({ access: true, page: 'ferrari', address });
    if (bal2 > 0) return res.json({ access: true, page: 'lamborghini', address });

    return res.json({ access: false, reason: 'No SpeedGate NFT found in this wallet' });

  } catch (e) {
    res.status(400).json({ error: 'Invalid signature' });
  }
});

// Step 3: Get total supply of each token
app.get('/api/supply', async (req, res) => {
  try {
    const [supply0, supply1, supply2] = await Promise.all([
      contract.totalSupply(0),
      contract.totalSupply(1),
      contract.totalSupply(2),
    ]);

    res.json({
      porsche: supply0.toString(),
      ferrari: supply1.toString(),
      lamborghini: supply2.toString(),
    });
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch supply' });
  }
});

app.listen(PORT, () => {
  console.log(`SpeedGate server running at http://localhost:${PORT}`);
});