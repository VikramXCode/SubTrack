const { body } = require('express-validator');

const subscriptionValidation = [
  body('customer_id').isInt().withMessage('Customer ID is required'),
  body('quotation_template_id').optional({ nullable: true }).isInt(),
  body('recurring_plan_id').optional({ nullable: true }).isInt(),
  body('payment_term_id').optional({ nullable: true }).isInt(),
  body('order_lines').isArray({ min: 1 }).withMessage('At least one order line is required'),
  body('order_lines.*.product_id').isInt().withMessage('Product ID is required for each line'),
  body('order_lines.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be >= 1'),
  body('order_lines.*.unit_price').isFloat({ min: 0 }).withMessage('Unit price must be >= 0'),
];

module.exports = { subscriptionValidation };
