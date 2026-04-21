const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { prisma } = require('../lib/prisma');
const { serializeUserPublic } = require('../utils/serializers');
const { AppError } = require('../utils/AppError');
const { getJwtSecret } = require('../middlewares/authenticate');

const SALT_ROUNDS = 10;

function signToken(userId) {
  return jwt.sign({ userId }, getJwtSecret(), { expiresIn: '7d' });
}

class AuthService {
  async register({ name, email, password }) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new AppError('Email already registered', 409, null);
    }
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await prisma.user.create({
      data: { name, email, passwordHash },
    });
    const token = signToken(user.userId);
    return { token, user: serializeUserPublic(user) };
  }

  async login({ email, password }) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new AppError('Invalid email or password', 401, null);
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      throw new AppError('Invalid email or password', 401, null);
    }
    const token = signToken(user.userId);
    return { token, user: serializeUserPublic(user) };
  }

  async me(userId) {
    const user = await prisma.user.findUnique({ where: { userId } });
    if (!user) {
      throw new AppError('User not found', 404, null);
    }
    return serializeUserPublic(user);
  }
}

module.exports = new AuthService();
