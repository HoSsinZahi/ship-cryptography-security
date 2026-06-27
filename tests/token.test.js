const { generateToken, verifyToken } = require('../src/token');

test('JWT generation and verification', () => {
  const token = generateToken({ sub: 'user_123', email: 'ada@example.com' });
  const verification = verifyToken(token);

  expect(verification.valid).toBe(true);
  expect(verification.payload.email).toBe('ada@example.com');
});
