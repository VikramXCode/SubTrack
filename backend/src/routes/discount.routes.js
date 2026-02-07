const router = require('express').Router();
const { discountController } = require('../controllers/config.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { discountValidation } = require('../validations/common.validation');

router.use(authenticateJWT);

// Only admins can create/edit/delete discounts
router.get('/', authorizeRoles('admin', 'internal'), discountController.getAll);
router.get('/:id', authorizeRoles('admin', 'internal'), discountController.getById);
router.post('/', authorizeRoles('admin'), discountValidation, validate, discountController.create);
router.put('/:id', authorizeRoles('admin'), discountValidation, validate, discountController.update);
router.delete('/:id', authorizeRoles('admin'), discountController.remove);

module.exports = router;
