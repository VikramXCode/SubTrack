const router = require('express').Router();
const ctrl = require('../controllers/subscription.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { subscriptionValidation } = require('../validations/subscription.validation');

router.use(authenticateJWT);
router.use(authorizeRoles('admin', 'internal'));

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', subscriptionValidation, validate, ctrl.create);
router.put('/:id', ctrl.update);
router.post('/:id/send', ctrl.send);
router.post('/:id/confirm', ctrl.confirm);
router.post('/:id/create-invoice', ctrl.createInvoice);
router.post('/:id/renew', ctrl.renew);
router.post('/:id/upsell', ctrl.upsell);
router.post('/:id/cancel', ctrl.cancel);
router.post('/:id/close', ctrl.close);
router.get('/:id/history', ctrl.getHistory);

module.exports = router;
