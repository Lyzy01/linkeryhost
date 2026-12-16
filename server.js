const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

// Demo PIN for the /redeem flow (change as needed)
const VALID_PIN = '612789';
const ONE_TIME_CODE = '0n3hundr3d';
const redeemedCodes = new Set();

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/redeem', (req, res) => {
  res.sendFile(path.join(__dirname, 'redeem.html'));
});

app.post('/api/redeem', (req, res) => {
  const { pin, code } = req.body || {};

  if (!pin || String(pin).trim() !== VALID_PIN) {
    return res.status(400).json({ ok: false, message: 'Invalid PIN.' });
  }

  const cleanCode = String(code || '').trim();
  if (cleanCode !== ONE_TIME_CODE) {
    return res.status(400).json({ ok: false, message: 'Invalid or unrecognized code.' });
  }

  if (redeemedCodes.has(cleanCode)) {
    return res.status(409).json({ ok: false, message: 'Code 0n3hundr3d has already been redeemed.' });
  }

  redeemedCodes.add(cleanCode);
  return res.json({
    ok: true,
    message: 'Code 0n3hundr3d redeemed once and now locked.'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
