const router = require('express').Router();
const ctrl = require('../controllers/cart.controller');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { cartItemValidation } = require('../validations/common.validation');

router.use(authenticateJWT);
router.use(authorizeRoles('portal'));

router.get('/', ctrl.getCart);
router.post('/add', cartItemValidation, validate, ctrl.addItem);
router.put('/:itemId', ctrl.updateItem);
router.delete('/:itemId', ctrl.removeItem);
router.post('/apply-discount', ctrl.applyDiscount);
router.delete('/discount', ctrl.removeDiscount);
router.post('/checkout', ctrl.checkout);

module.exports = router;
