const { body } = require('express-validator');

const productValidation = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('type').isIn(['service', 'goods']).withMessage('Type must be service or goods'),
  body('sales_price').isFloat({ min: 0 }).withMessage('Sales price must be >= 0'),
  body('cost_price').optional().isFloat({ min: 0 }).withMessage('Cost price must be >= 0'),
  body('tax_id').optional({ nullable: true }).isInt(),
  body('description').optional().trim(),
];

module.exports = { productValidation };
