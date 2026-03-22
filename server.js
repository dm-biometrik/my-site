require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());

// API routes (must be before static middleware)
app.post('/api/chat', require('./api/chat'));
app.post('/api/generate-proposal', require('./api/generate-proposal'));

// Serve static site files
app.use(express.static(path.join(__dirname)));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Biometrik Health dev server running at http://localhost:${PORT}`);
});
