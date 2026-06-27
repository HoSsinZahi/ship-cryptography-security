const { generateHmacSecret, generateHmacSignature, verifyHmacSignature } = require('../src/hmac');

test('HMAC generation and verification', () => {
  const secret = generateHmacSecret();
  const message = 'important message';
  const signature = generateHmacSignature(message, secret);

  expect(signature).toHaveLength(64);
  expect(verifyHmacSignature(message, signature, secret)).toBe(true);
});

test('HMAC rejects tampered message', () => {
  const secret = generateHmacSecret();
  const message = 'important message';
  const signature = generateHmacSignature(message, secret);

  expect(verifyHmacSignature(`${message} tampered`, signature, secret)).toBe(false);
});
