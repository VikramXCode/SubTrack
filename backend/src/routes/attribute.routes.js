const router = require('express').Router();
const { attributeController } = require('../controllers/config.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { attributeValidation, attributeValueValidation } = require('../validations/common.validation');

router.use(authenticateJWT);
router.use(authorizeRoles('admin', 'internal'));

router.get('/', attributeController.getAll);
router.get('/:id', attributeController.getById);
router.post('/', attributeValidation, validate, attributeController.create);
router.put('/:id', attributeValidation, validate, attributeController.update);
router.delete('/:id', attributeController.remove);

// Attribute values
router.post('/:id/values', attributeValueValidation, validate, attributeController.addValue);
router.delete('/:id/values/:valueId', attributeController.removeValue);

module.exports = router;
