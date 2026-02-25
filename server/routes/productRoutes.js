const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Sabko dikhao (No login needed)
router.get('/', productController.getAllProducts);

// Ek specific product dikhao
router.get('/:id', productController.getProductById);

module.exports = router;