const { validationResult } = require('express-validator');

/**
 * Check express-validator results and return 400 if errors exist.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((e) => e.msg);
    console.error('Validation errors:', messages);
    return res.status(400).json({ errors: messages });
  }
  next();
};

module.exports = { validate };
