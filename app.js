const express = require('express');
const client = require('prom-client');
const { calculateRemainingStock } = require('./stock');

const app = express();
app.use(express.json());

// Collect default metrics such as CPU, memory and event loop lag
client.collectDefaultMetrics();

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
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
