const crypto = require('crypto');
const { validateMessageInput } = require('./validation');

function generateSHA256Hash(message) {
  const result = validateMessageInput(message, 5000);
  if (!result.valid) {
    const error = new Error(result.errors[0]);
    error.details = result.errors;
    throw error;
  }

  return crypto.createHash('sha256').update(String(message)).digest('hex');
}

function verifySHA256Hash(message, expectedHash) {
  return generateSHA256Hash(message) === expectedHash;
}

module.exports = {
  generateSHA256Hash,
  verifySHA256Hash,
};
