const router = require('express').Router();
const ctrl = require('../controllers/invoice.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');

router.use(authenticateJWT);

router.get('/:id', ctrl.getById);
router.post('/:id/confirm', authorizeRoles('admin', 'internal'), ctrl.confirm);
router.post('/:id/cancel', authorizeRoles('admin', 'internal'), ctrl.cancel);
router.post('/:id/reset-draft', authorizeRoles('admin', 'internal'), ctrl.resetDraft);
router.post('/:id/pay', ctrl.pay);

module.exports = router;
