const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'ship-cryptography-security-demo-secret';
const JWT_EXPIRES_IN = '1h';

function generateToken(payload, options = {}) {
  return jwt.sign(payload, JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: options.expiresIn || JWT_EXPIRES_IN,
  });
}

function verifyToken(token) {
  try {
    const payload = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
    return {
      valid: true,
      payload,
    };
  } catch (error) {
    return {
      valid: false,
      error: 'Invalid token',
    };
  }
}

module.exports = {
  generateToken,
  verifyToken,
  JWT_SECRET,
};
