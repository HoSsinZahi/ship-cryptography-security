const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { addUser, findUserByEmail, getSafeUser } = require('./users');
const { validateRegistrationInput, validateLoginInput } = require('./validation');
const { generateToken, verifyToken } = require('./token');

const BCRYPT_SALT_ROUNDS = 10;

function ensureRegistrationInput(input) {
  const result = validateRegistrationInput(input);
  if (!result.valid) {
    const error = new Error(result.errors[0]);
    error.details = result.errors;
    throw error;
  }
}

function ensureLoginInput(input) {
  const result = validateLoginInput(input);
  if (!result.valid) {
    const error = new Error(result.errors[0]);
    error.details = result.errors;
    throw error;
  }
}

async function registerUser(name, email, password) {
  ensureRegistrationInput({ name, email, password });

  if (findUserByEmail(email)) {
    throw new Error('Email already exists');
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
  const user = addUser({ name, email, passwordHash });

  return getSafeUser(user);
}

async function loginUser(email, password) {
  ensureLoginInput({ email, password });

  const user = findUserByEmail(email);
  const passwordMatches = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!user || !passwordMatches) {
    throw new Error('Invalid credentials');
  }

  const token = generateToken({
    sub: user.id,
    email: user.email,
    name: user.name,
  });

  return {
    token,
    user: getSafeUser(user),
  };
}

function verifyUserToken(token) {
  return verifyToken(token);
}

function createAuthId() {
  return crypto.randomBytes(16).toString('hex');
}

module.exports = {
  registerUser,
  loginUser,
  verifyUserToken,
  createAuthId,
};
