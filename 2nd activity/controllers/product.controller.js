const Product = require('../models/Product');
const { handleValidationErrors } = require('../utils/errorHandler');

const createProduct = async (req, res) => {
  const validationError = handleValidationErrors(req, res);
  if (validationError) return;

  try {
    const { name, price, category, stock, description } = req.body;
    const product = await Product.create({ name, price, category, stock, description });
    return res.status(201).json({ success: true, product });
  } catch (error) {
    console.error('[Server error]', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const getProductById = async (req, res) => {
  const validationError = handleValidationErrors(req, res);
  if (validationError) return;

  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    return res.status(200).json({ success: true, product });
  } catch (error) {
    console.error('[Server error]', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const listProducts = async (req, res) => {
  const validationError = handleValidationErrors(req, res);
  if (validationError) return;

  try {
    const { page = 1, category } = req.query;
    const filter = category ? { category } : {};
    const products = await Product.find(filter).limit(10).skip((page - 1) * 10);
    return res.status(200).json({ success: true, products });
  } catch (error) {
    console.error('[Server error]', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

module.exports = { createProduct, getProductById, listProducts };
