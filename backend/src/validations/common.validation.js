const { body } = require('express-validator');

const contactValidation = [
  body('name').trim().notEmpty().withMessage('Contact name is required'),
  body('email').optional().isEmail().withMessage('Valid email is required'),
  body('phone').optional().trim(),
  body('address').optional().trim(),
];

const discountValidation = [
  body('name').trim().notEmpty().withMessage('Discount name is required'),
  body('code').trim().notEmpty().withMessage('Discount code is required'),
  body('type').isIn(['percentage', 'fixed']).withMessage('Type must be percentage or fixed'),
  body('amount').isFloat({ min: 0 }).withMessage('Amount must be >= 0'),
  body('start_date').optional({ nullable: true }).isISO8601(),
  body('end_date').optional({ nullable: true }).isISO8601(),
  body('limit_usage').optional().isBoolean(),
  body('max_usage').optional({ nullable: true }).isInt({ min: 1 }),
  body('min_purchase').optional({ nullable: true }).isFloat({ min: 0 }),
  body('min_quantity').optional({ nullable: true }).isInt({ min: 1 }),
  body('product_id').optional({ nullable: true }).isInt(),
];

const taxValidation = [
  body('name').trim().notEmpty().withMessage('Tax name is required'),
  body('amount').isFloat({ min: 0 }).withMessage('Amount must be >= 0'),
  body('computation').isIn(['percentage', 'fixed']).withMessage('Computation must be percentage or fixed'),
];

const attributeValidation = [
  body('name').trim().notEmpty().withMessage('Attribute name is required'),
];

const attributeValueValidation = [
  body('value').trim().notEmpty().withMessage('Value is required'),
  body('extra_price').optional().isFloat({ min: 0 }),
];

const recurringPlanValidation = [
  body('name').trim().notEmpty().withMessage('Plan name is required'),
  body('billing_period_value').isInt({ min: 1 }).withMessage('Billing period value must be >= 1'),
  body('billing_period_unit').isIn(['weeks', 'month', 'year']).withMessage('Invalid billing period unit'),
  body('closable').optional().isBoolean(),
  body('pausable').optional().isBoolean(),
  body('renewable').optional().isBoolean(),
];

const quotationTemplateValidation = [
  body('name').trim().notEmpty().withMessage('Template name is required'),
  body('validity_days').optional().isInt({ min: 1 }),
  body('recurring_plan_id').optional({ nullable: true }).isInt(),
  body('last_forever').optional().isBoolean(),
];

const paymentTermValidation = [
  body('name').trim().notEmpty().withMessage('Payment term name is required'),
  body('due_days').isInt({ min: 0 }).withMessage('Due days must be >= 0'),
  body('early_discount_amount').optional({ nullable: true }).isFloat({ min: 0 }),
  body('early_discount_type').optional({ nullable: true }).trim(),
];

const cartItemValidation = [
  body('product_id').isInt().withMessage('Product ID is required'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be >= 1'),
  body('variant_id').optional({ nullable: true }).isInt(),
  body('recurring_plan_id').optional({ nullable: true }).isInt(),
];

module.exports = {
  contactValidation,
  discountValidation,
  taxValidation,
  attributeValidation,
  attributeValueValidation,
  recurringPlanValidation,
  quotationTemplateValidation,
  paymentTermValidation,
  cartItemValidation,
};
