const { generateAes256GcmKey, encryptText, decryptText } = require('../src/encryption');

test('AES encryption and decryption', () => {
  const key = generateAes256GcmKey();
  const plaintext = 'Confidential message';
  const encrypted = encryptText(plaintext, key);
  const decrypted = decryptText(encrypted, key);

  expect(encrypted.iv).toBeDefined();
  expect(encrypted.ciphertext).toBeDefined();
  expect(encrypted.authTag).toBeDefined();
  expect(decrypted).toBe(plaintext);
});

test('AES rejects tampered ciphertext/auth tag', () => {
  const key = generateAes256GcmKey();
  const encrypted = encryptText('Confidential message', key);

  const tamperedCiphertext = {
    ...encrypted,
    ciphertext: `${encrypted.ciphertext.slice(0, -2)}00`,
  };

  expect(() => decryptText(tamperedCiphertext, key)).toThrow('Decryption failed');
});
