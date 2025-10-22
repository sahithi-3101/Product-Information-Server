const express = require('express');
const router = express.Router();
let products = [
  { id: 1, name: 'Blue T-Shirt', price: 19.99 },
  { id: 2, name: 'Coffee Mug', price: 9.5 }
];
let nextId = 3;
router.get('/', (req, res) => {
  res.json(products);
});
router.post('/', (req, res) => {
  const { name, price } = req.body;
  if (!name || typeof price !== 'number') {
    return res.status(400).json({ error: 'Invalid product. Provide name (string) and price (number).' });
  }
  const newProduct = { id: nextId++, name, price };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

module.exports = router;
