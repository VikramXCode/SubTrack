const router = require('express').Router();
const ctrl = require('../controllers/portalOrder.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');

router.use(authenticateJWT);
router.use(authorizeRoles('portal'));

router.get('/', ctrl.getMyOrders);
router.get('/:id', ctrl.getMyOrderById);
router.post('/:id/renew', ctrl.renewMyOrder);
router.post('/:id/close', ctrl.closeMyOrder);

module.exports = router;
