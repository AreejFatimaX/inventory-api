const express = require('express');
const { calculateRemainingStock } = require('./stock');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};

  try {
    const remaining = calculateRemainingStock(quantity, sold);
    res.json({ quantity, sold, remaining });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Runs when the request body is not valid JSON
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});

module.exports = app;
