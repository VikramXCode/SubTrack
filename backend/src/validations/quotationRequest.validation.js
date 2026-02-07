const { body } = require('express-validator');

const quotationRequestValidation = [
  body('productId').isInt().withMessage('Product ID is required'),
  body('quantity').isFloat({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('requestedPrice').optional().isFloat({ min: 0 }).withMessage('Requested price must be positive'),
  body('contactId').optional().isInt().withMessage('Contact ID must be valid'),
  body('notes').optional().trim(),
];

const updateQuotationValidation = [
  body('quotedPrice').optional().isFloat({ min: 0 }).withMessage('Quoted price must be positive'),
  body('adminNotes').optional().trim(),
  body('status').optional().isIn(['pending', 'quoted', 'accepted', 'rejected', 'negotiating']).withMessage('Invalid status'),
];

module.exports = {
  quotationRequestValidation,
  updateQuotationValidation,
};
