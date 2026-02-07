const router = require('express').Router();
const { quotationTemplateController } = require('../controllers/config.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { quotationTemplateValidation } = require('../validations/common.validation');

router.use(authenticateJWT);
router.use(authorizeRoles('admin', 'internal'));

router.get('/', quotationTemplateController.getAll);
router.get('/:id', quotationTemplateController.getById);
router.post('/', quotationTemplateValidation, validate, quotationTemplateController.create);
router.put('/:id', quotationTemplateValidation, validate, quotationTemplateController.update);
router.delete('/:id', quotationTemplateController.remove);

module.exports = router;
