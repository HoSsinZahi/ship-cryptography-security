const { clearUsers } = require('./users');
const { registerUser, loginUser, verifyUserToken } = require('./auth');
const { generateSHA256Hash, verifySHA256Hash } = require('./hashing');
const { generateHmacSecret, generateHmacSignature, verifyHmacSignature } = require('./hmac');
const { generateAes256GcmKey, encryptText, decryptText } = require('./encryption');
const { validateRegistrationInput } = require('./validation');

async function solve() {
  clearUsers();

  const invalidInput = validateRegistrationInput({
    name: '',
    email: 'invalid-email',
    password: 'weak',
  });

  const registration = await registerUser(
    'Ada Lovelace',
    'ada@example.com',
    'SecurePass123!'
  );

  const login = await loginUser('ada@example.com', 'SecurePass123!');
  const tokenVerification = verifyUserToken(login.token);

  const message = 'Ship cryptography securely';
  const sha256Hash = generateSHA256Hash(message);
  const sha256Verified = verifySHA256Hash(message, sha256Hash);

  const hmacSecret = generateHmacSecret();
  const hmacSignature = generateHmacSignature(message, hmacSecret);
  const hmacVerified = verifyHmacSignature(message, hmacSignature, hmacSecret);

  const aesKey = generateAes256GcmKey();
  const encrypted = encryptText('Confidential message', aesKey);
  const decrypted = decryptText(encrypted, aesKey);

  return {
    success: true,
    registration,
    login: {
      verified: login.user.email === registration.email,
      tokenVerified: tokenVerification.valid,
    },
    hashing: {
      hash: sha256Hash,
      verified: sha256Verified,
    },
    hmac: {
      signature: hmacSignature,
      verified: hmacVerified,
    },
    encryption: {
      encrypted,
      decryptedText: decrypted,
    },
    validationErrors: invalidInput.errors,
  };
}

if (require.main === module) {
  solve()
    .then((result) => {
      console.log(JSON.stringify(result, null, 2));
    })
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}

module.exports = {
  solve,
};
