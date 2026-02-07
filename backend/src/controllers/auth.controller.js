const authService = require('../services/auth.service');
const asyncHandler = require('../utils/asyncHandler');

const signup = asyncHandler(async (req, res) => {
  const result = await authService.signup(req.body);
  res.status(201).json(result);
});

const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);
  res.json(result);
});

const resetPassword = asyncHandler(async (req, res) => {
  const result = await authService.resetPassword(req.body);
  res.json(result);
});

const resetPasswordConfirm = asyncHandler(async (req, res) => {
  const result = await authService.resetPasswordConfirm(req.body);
  res.json(result);
});

const logout = asyncHandler(async (_req, res) => {
  // JWT is stateless — client should discard the token
  res.json({ message: 'Logged out successfully' });
});

const me = asyncHandler(async (req, res) => {
  res.json(req.user);
});

module.exports = { signup, login, resetPassword, resetPasswordConfirm, logout, me };
