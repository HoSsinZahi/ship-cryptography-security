const { clearUsers } = require('../src/users');
const { registerUser, loginUser, verifyUserToken } = require('../src/auth');

beforeEach(() => {
  clearUsers();
});

test('successful registration', async () => {
  const user = await registerUser('Ada Lovelace', 'ada@example.com', 'SecurePass123!');

  expect(user).toMatchObject({
    name: 'Ada Lovelace',
    email: 'ada@example.com',
  });
  expect(user.passwordHash).toBeUndefined();
});

test('weak password rejection', async () => {
  await expect(registerUser('Ada Lovelace', 'ada@example.com', 'weak')).rejects.toThrow(
    'Password is too weak'
  );
});

test('duplicate email rejection', async () => {
  await registerUser('Ada Lovelace', 'ada@example.com', 'SecurePass123!');

  await expect(registerUser('Other User', 'ada@example.com', 'SecurePass123!')).rejects.toThrow(
    'Email already exists'
  );
});

test('successful login', async () => {
  await registerUser('Ada Lovelace', 'ada@example.com', 'SecurePass123!');

  const result = await loginUser('ada@example.com', 'SecurePass123!');

  expect(result.user.email).toBe('ada@example.com');
  expect(typeof result.token).toBe('string');
});

test('JWT verification', async () => {
  await registerUser('Ada Lovelace', 'ada@example.com', 'SecurePass123!');
  const result = await loginUser('ada@example.com', 'SecurePass123!');

  const verification = verifyUserToken(result.token);

  expect(verification.valid).toBe(true);
  expect(verification.payload.email).toBe('ada@example.com');
});
