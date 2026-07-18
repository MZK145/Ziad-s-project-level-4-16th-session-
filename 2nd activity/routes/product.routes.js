const express = require('express');
const router = express.Router();
const { createProduct, getProductById, listProducts } = require('../controllers/product.controller');
const { validateCreateProduct, validateGetProduct, validateListProducts } = require('../validators/product.validators');

router.post('/', validateCreateProduct, createProduct);
router.get('/:id', validateGetProduct, getProductById);
router.get('/', validateListProducts, listProducts);

module.exports = router;
