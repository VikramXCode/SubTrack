const router = require('express').Router();
const ctrl = require('../controllers/contact.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { contactValidation } = require('../validations/common.validation');

router.use(authenticateJWT);
router.use(authorizeRoles('admin', 'internal'));

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', contactValidation, validate, ctrl.create);
router.put('/:id', contactValidation, validate, ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
