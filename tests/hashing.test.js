const { generateSHA256Hash, verifySHA256Hash } = require('../src/hashing');

test('SHA-256 hash generation and verification', () => {
  const message = 'Ship cryptography securely';
  const hash = generateSHA256Hash(message);

  expect(hash).toHaveLength(64);
  expect(verifySHA256Hash(message, hash)).toBe(true);
});
