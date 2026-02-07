const router = require('express').Router();
const { recurringPlanController } = require('../controllers/config.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { recurringPlanValidation } = require('../validations/common.validation');

router.use(authenticateJWT);
router.use(authorizeRoles('admin', 'internal'));

router.get('/', recurringPlanController.getAll);
router.get('/:id', recurringPlanController.getById);
router.post('/', recurringPlanValidation, validate, recurringPlanController.create);
router.put('/:id', recurringPlanValidation, validate, recurringPlanController.update);
router.delete('/:id', recurringPlanController.remove);

module.exports = router;
