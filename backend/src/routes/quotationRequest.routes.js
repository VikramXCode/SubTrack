const router = require('express').Router();
const ctrl = require('../controllers/quotationRequest.controller');
const { authenticateJWT } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { quotationRequestValidation, updateQuotationValidation } = require('../validations/quotationRequest.validation');

// All routes require authentication
router.use(authenticateJWT);

// Get all quotation requests (filtered by role)
router.get('/', ctrl.getAll);

// Get quotation request by ID
router.get('/:id', ctrl.getById);

// Create quotation request (portal users)
router.post('/', quotationRequestValidation, validate, ctrl.create);

// Update quotation request - send quote (internal/admin)
router.put('/:id', updateQuotationValidation, validate, ctrl.update);

// Update status - accept/reject/negotiate (portal users)
router.patch('/:id/status', ctrl.updateStatus);

// Delete quotation request
router.delete('/:id', ctrl.remove);

module.exports = router;
