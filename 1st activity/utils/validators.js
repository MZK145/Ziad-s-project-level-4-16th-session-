const { body, param, query } = require('express-validator');

const validateRegister = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter'),
  body('role')
    .optional()
    .isIn(['user', 'admin']).withMessage("Role must be 'user' or 'admin'"),
];

const validateUserId = [
  param('id')
    .isMongoId().withMessage('Invalid user ID format'),
];

const validateListUsers = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('role')
    .optional()
    .isIn(['user', 'admin']).withMessage("Role must be 'user' or 'admin'"),
];

module.exports = { validateRegister, validateUserId, validateListUsers };
