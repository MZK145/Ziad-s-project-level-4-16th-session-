const { validationResult } = require('express-validator');

const handleValidationErrors = (req, res) => {
  // ✅ Only first error per field
  const errors = validationResult(req, { onlyFirstError: true });

  if (!errors.isEmpty()) {
    // ✅ Log raw errors for debugging
    console.error(errors.array());

    return res.status(400).json({
      success: false,
      // ✅ Map errors to { field, message }
      errors: errors.array().map(e => ({ field: e.path, message: e.msg })),
    });
  }

  return null;
};

module.exports = { handleValidationErrors };
