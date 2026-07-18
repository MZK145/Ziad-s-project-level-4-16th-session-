const { body, param, query } = require('express-validator');

const ALLOWED_CATEGORIES = ['electronics', 'clothing', 'books', 'food'];

const validateCreateProduct = [
  body('name').notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name must be under 100 characters'),
  body('price').notEmpty().withMessage('Price is required')
    .isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
  body('category').notEmpty().withMessage('Category is required')
    .isIn(ALLOWED_CATEGORIES).withMessage('Invalid category'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('description').optional().isLength({ max: 300 }).withMessage('Description too long'),
];

const validateGetProduct = [
  param('id').isMongoId().withMessage('Invalid product ID'),
];

const validateListProducts = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be at least 1'),
  query('category').optional().isIn(ALLOWED_CATEGORIES).withMessage('Invalid category filter'),
];

module.exports = { validateCreateProduct, validateGetProduct, validateListProducts };
