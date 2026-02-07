const router = require('express').Router();
const { taxController } = require('../controllers/config.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { taxValidation } = require('../validations/common.validation');

router.use(authenticateJWT);
router.use(authorizeRoles('admin', 'internal'));

router.get('/', taxController.getAll);
router.get('/:id', taxController.getById);
router.post('/', taxValidation, validate, taxController.create);
router.put('/:id', taxValidation, validate, taxController.update);
router.delete('/:id', taxController.remove);

module.exports = router;
