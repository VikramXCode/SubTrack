const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('../config');
const prisma = require('../config/database');
const AppError = require('../utils/AppError');

const signup = async ({ name, email, password, phone, address }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new AppError('Email already in use', 409);
  }

  const hashedPassword = await bcrypt.hash(password, config.bcrypt.saltRounds);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: 'portal',
      phone,
      address,
    },
    select: { id: true, name: true, email: true, role: true, created_at: true },
  });

  const token = jwt.sign({ id: user.id, role: user.role }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });

  return { user, token };
};

const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = jwt.sign({ id: user.id, role: user.role }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });

  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token,
  };
};

const resetPassword = async ({ email }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    // Don't reveal whether user exists
    return { message: 'If the email exists, a reset link has been sent' };
  }

  // Generate a short-lived reset token
  const resetToken = jwt.sign({ id: user.id, purpose: 'reset' }, config.jwt.secret, {
    expiresIn: '1h',
  });

  // In production, send this via email. For now, return it.
  return { message: 'If the email exists, a reset link has been sent', resetToken };
};

const resetPasswordConfirm = async ({ token, password }) => {
  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    if (decoded.purpose !== 'reset') {
      throw new AppError('Invalid reset token', 400);
    }

    const hashedPassword = await bcrypt.hash(password, config.bcrypt.saltRounds);
    await prisma.user.update({
      where: { id: decoded.id },
      data: { password: hashedPassword },
    });

    return { message: 'Password reset successfully' };
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Invalid or expired reset token', 400);
  }
};

module.exports = { signup, login, resetPassword, resetPasswordConfirm };
