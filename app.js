const express = require('express');
const cors = require('cors');
const os = require('os');
const http = require('http');
const productsRouter = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use(express.static('public'));

app.use('/products', productsRouter);

const server = http.createServer(app);

server.on('request', (req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
});

server.listen(PORT, () => {
  const cpus = os.cpus() ? os.cpus().length : 'unknown';
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`System platform: ${os.platform()}`);
  console.log(`CPU cores: ${cpus}`);
});
