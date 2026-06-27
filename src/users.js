const crypto = require('crypto');

const users = [];

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function createUserId() {
  return `user_${crypto.randomBytes(16).toString('hex')}`;
}

function addUser({ name, email, passwordHash }) {
  const user = {
    id: createUserId(),
    name: String(name).trim(),
    email: normalizeEmail(email),
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  return user;
}

function findUserByEmail(email) {
  const normalizedEmail = normalizeEmail(email);
  return users.find((user) => user.email === normalizedEmail) || null;
}

function clearUsers() {
  users.length = 0;
}

function getSafeUser(user) {
  if (!user) {
    return null;
  }

  const { passwordHash, ...safeUser } = user;
  return { ...safeUser };
}

function listSafeUsers() {
  return users.map(getSafeUser);
}

module.exports = {
  addUser,
  findUserByEmail,
  clearUsers,
  getSafeUser,
  listSafeUsers,
  normalizeEmail,
};
