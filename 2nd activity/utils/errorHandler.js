const { validationResult } = require('express-validator');

const handleValidationErrors = (req, res) => {
  const errors = validationResult(req, { onlyFirstError: true });

  if (!errors.isEmpty()) {
    console.log('[Validation failure]', errors.array());
    return res.status(400).json({
      success: false,
      errors: errors.array().map(e => ({ field: e.path, message: e.msg })),
    });
  }

  return null;
};

module.exports = { handleValidationErrors };
