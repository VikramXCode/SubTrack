const router = require('express').Router();
const { paymentTermController } = require('../controllers/config.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { paymentTermValidation } = require('../validations/common.validation');

router.use(authenticateJWT);
router.use(authorizeRoles('admin', 'internal'));

router.get('/', paymentTermController.getAll);
router.get('/:id', paymentTermController.getById);
router.post('/', paymentTermValidation, validate, paymentTermController.create);
router.put('/:id', paymentTermValidation, validate, paymentTermController.update);
router.delete('/:id', paymentTermController.remove);

module.exports = router;
