const app = require('./app');

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Inventory API is running on port ${PORT}`);
});
