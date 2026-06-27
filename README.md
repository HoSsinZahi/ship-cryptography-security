# Ship Cryptography for Security

Beginner-friendly Node.js CommonJS project for the jile.school Day 10 challenge. It demonstrates practical cryptography basics for secure applications using only in-memory storage.

## Learning Objectives

- Register users safely
- Hash passwords with `bcryptjs`
- Authenticate users with JWTs
- Generate and verify SHA-256 hashes
- Sign and verify message integrity with HMAC
- Encrypt and decrypt data with AES-256-GCM
- Validate user input with clear error handling

## Technologies Used

- Node.js CommonJS
- Jest
- `bcryptjs`
- `jsonwebtoken`
- Built-in `crypto` module

## Project Structure

```text
src/
  users.js
  auth.js
  token.js
  hashing.js
  hmac.js
  encryption.js
  validation.js
  solve.js

tests/
  auth.test.js
  token.test.js
  hashing.test.js
  hmac.test.js
  encryption.test.js
  validation.test.js
  solve.test.js
```

## Installation

```bash
npm install
```

## Run Tests

```bash
npm test
```

## Run Demo

```bash
npm run demo
```

## Cryptography Concepts Learned

- Password hashing with `bcrypt`
- Signed tokens with JWT
- One-way hashing with SHA-256
- Message integrity with HMAC-SHA256
- Authenticated encryption with AES-256-GCM
- Safe comparison with timing-safe checks

## Security Decisions

- Plaintext passwords are never stored
- Passwords are hashed with `bcryptjs`
- AES keys and IVs are generated with `crypto.randomBytes`
- HMAC comparisons use `crypto.timingSafeEqual`
- Returned user objects exclude password hashes
- Storage stays in memory only, with no database

## Example Output

```json
{
  "success": true,
  "registration": {
    "id": "user_...",
    "name": "Ada Lovelace",
    "email": "ada@example.com"
  },
  "login": {
    "verified": true
  },
  "hashing": {
    "verified": true
  },
  "hmac": {
    "verified": true
  },
  "encryption": {
    "decryptedText": "Confidential message"
  },
  "validationErrors": [
    "Name is required",
    "Email is required",
    "Password is required"
  ]
}
```

## Author

EL HOUSSINE ZAHI
