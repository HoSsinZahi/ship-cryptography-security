const crypto = require('crypto');
const { validateMessageInput } = require('./validation');

function generateHmacSecret() {
  return crypto.randomBytes(32).toString('hex');
}

function generateHmacSignature(message, secret) {
  const result = validateMessageInput(message, 5000);
  if (!result.valid) {
    const error = new Error(result.errors[0]);
    error.details = result.errors;
    throw error;
  }

  if (typeof secret !== 'string' || secret.trim().length === 0) {
    throw new Error('Secret is required');
  }

  return crypto.createHmac('sha256', secret).update(String(message)).digest('hex');
}

function verifyHmacSignature(message, signature, secret) {
  try {
    const expectedSignature = generateHmacSignature(message, secret);
    const expectedBuffer = Buffer.from(expectedSignature, 'hex');
    const actualBuffer = Buffer.from(String(signature || ''), 'hex');

    if (expectedBuffer.length !== actualBuffer.length) {
      return false;
    }

    return crypto.timingSafeEqual(expectedBuffer, actualBuffer);
  } catch (error) {
    return false;
  }
}

module.exports = {
  generateHmacSecret,
  generateHmacSignature,
  verifyHmacSignature,
};
