const express = require('express');
const { createProduct, getProducts, getProduct } = require('../controller/productController');
const router = express.Router();


router.post('/products', createProduct);
router.get('/products/:id', getProduct);
router.get('/products', getProducts);

module.exports = router;