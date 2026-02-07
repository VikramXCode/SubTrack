const router = require('express').Router();
const ctrl = require('../controllers/product.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { productValidation } = require('../validations/product.validation');

// All product routes require authentication
router.use(authenticateJWT);

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', authorizeRoles('admin', 'internal'), productValidation, validate, ctrl.create);
router.put('/:id', authorizeRoles('admin', 'internal'), productValidation, validate, ctrl.update);
router.delete('/:id', authorizeRoles('admin'), ctrl.remove);
router.patch('/:id/archive', authorizeRoles('admin', 'internal'), ctrl.toggleArchive);

module.exports = router;
