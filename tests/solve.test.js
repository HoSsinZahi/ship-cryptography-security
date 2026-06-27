const { solve } = require('../src/solve');

test('solve full workflow returns success true', async () => {
  const result = await solve();

  expect(result.success).toBe(true);
  expect(result.login.verified).toBe(true);
  expect(result.login.tokenVerified).toBe(true);
  expect(result.hashing.verified).toBe(true);
  expect(result.hmac.verified).toBe(true);
  expect(result.encryption.decryptedText).toBe('Confidential message');
  expect(result.validationErrors.length).toBeGreaterThan(0);
});
