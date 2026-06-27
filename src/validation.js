function isEmpty(value) {
  return String(value || '').trim().length === 0;
}

function validateLength(value, maxLength) {
  return String(value || '').trim().length <= maxLength;
}

function validateEmailFormat(email) {
  const normalized = String(email || '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
}

function validatePasswordStrength(password) {
  const value = String(password || '');
  return (
    value.length >= 8
    && /[a-z]/.test(value)
    && /[A-Z]/.test(value)
    && /\d/.test(value)
    && /[^A-Za-z0-9]/.test(value)
  );
}

function validateRegistrationInput({ name, email, password }) {
  const errors = [];

  if (isEmpty(name)) {
    errors.push('Name is required');
  } else if (!validateLength(name, 100)) {
    errors.push('Name is too long');
  }

  if (isEmpty(email)) {
    errors.push('Email is required');
  } else if (!validateLength(email, 254)) {
    errors.push('Email is too long');
  } else if (!validateEmailFormat(email)) {
    errors.push('Invalid email');
  }

  if (isEmpty(password)) {
    errors.push('Password is required');
  } else if (!validateLength(password, 128)) {
    errors.push('Password is too long');
  } else if (!validatePasswordStrength(password)) {
    errors.push('Password is too weak');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

function validateLoginInput({ email, password }) {
  const errors = [];

  if (isEmpty(email)) {
    errors.push('Email is required');
  } else if (!validateEmailFormat(email)) {
    errors.push('Invalid email');
  }

  if (isEmpty(password)) {
    errors.push('Password is required');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

function validateMessageInput(message, maxLength = 1000) {
  const errors = [];

  if (isEmpty(message)) {
    errors.push('Message is required');
  } else if (!validateLength(message, maxLength)) {
    errors.push('Message is too long');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

module.exports = {
  validateRegistrationInput,
  validateLoginInput,
  validateMessageInput,
  validateEmailFormat,
  validatePasswordStrength,
};
