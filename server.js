const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <body style="background:#0f172a;color:#f8fafc;font-family:sans-serif;display:flex;justify-content:center;align-items:center;height:100vh;margin:0;">
      <div style="text-align:center;">
        <h2>LinkeryHost School Project</h2>
        <p>Visit <a href="/redeem/linkeryhundred$=true" style="color:#38bdf8;">/redeem/linkeryhundred$=true</a> to view the mockup.</p>
      </div>
    </body>
  `);
});

app.get('/redeem/:code', (req, res) => {
  if (req.params.code === 'linkeryhundred$=true') {
    res.sendFile(path.join(__dirname, 'redeem.html'));
  } else {
    res.status(404).send('<h1>404 - Invalid Mockup Link</h1>');
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
