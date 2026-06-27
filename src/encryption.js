const crypto = require('crypto');

function generateAes256GcmKey() {
  return crypto.randomBytes(32);
}

function toKeyBuffer(key) {
  if (Buffer.isBuffer(key)) {
    if (key.length !== 32) {
      throw new Error('AES-256-GCM key must be 32 bytes');
    }
    return key;
  }

  if (typeof key === 'string') {
    const buffer = Buffer.from(key, 'hex');
    if (buffer.length !== 32) {
      throw new Error('AES-256-GCM key must be 32 bytes');
    }
    return buffer;
  }

  throw new Error('AES-256-GCM key is required');
}

function encryptText(plaintext, key) {
  if (typeof plaintext !== 'string' || plaintext.trim().length === 0) {
    throw new Error('Plaintext is required');
  }

  const keyBuffer = toKeyBuffer(key);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', keyBuffer, iv);
  const encrypted = Buffer.concat([
    cipher.update(plaintext, 'utf8'),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  return {
    iv: iv.toString('hex'),
    ciphertext: encrypted.toString('hex'),
    authTag: authTag.toString('hex'),
  };
}

function decryptText(payload, key) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Encrypted payload is required');
  }

  const { iv, ciphertext, authTag } = payload;
  const keyBuffer = toKeyBuffer(key);

  try {
    const decipher = crypto.createDecipheriv('aes-256-gcm', keyBuffer, Buffer.from(iv, 'hex'));
    decipher.setAuthTag(Buffer.from(authTag, 'hex'));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(ciphertext, 'hex')),
      decipher.final(),
    ]);

    return decrypted.toString('utf8');
  } catch (error) {
    throw new Error('Decryption failed');
  }
}

module.exports = {
  generateAes256GcmKey,
  encryptText,
  decryptText,
};
