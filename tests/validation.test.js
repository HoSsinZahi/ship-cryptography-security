const { validateRegistrationInput } = require('../src/validation');

test('input validation rejects invalid email', () => {
  const result = validateRegistrationInput({
    name: 'Ada Lovelace',
    email: 'invalid-email',
    password: 'SecurePass123!',
  });

  expect(result.valid).toBe(false);
  expect(result.errors).toContain('Invalid email');
});
