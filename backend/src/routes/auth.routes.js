const router = require('express').Router();
const ctrl = require('../controllers/auth.controller');
const { authenticateJWT } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const {
  loginValidation,
  signupValidation,
  resetPasswordValidation,
  resetPasswordConfirmValidation,
} = require('../validations/auth.validation');

router.post('/signup', signupValidation, validate, ctrl.signup);
router.post('/login', loginValidation, validate, ctrl.login);
router.post('/reset-password', resetPasswordValidation, validate, ctrl.resetPassword);
router.post('/reset-password/confirm', resetPasswordConfirmValidation, validate, ctrl.resetPasswordConfirm);
router.post('/logout', authenticateJWT, ctrl.logout);
router.get('/me', authenticateJWT, ctrl.me);

module.exports = router;
