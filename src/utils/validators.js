export const isNotEmpty = (value) => typeof value === 'string' && value.trim().length > 0;

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const isValidPassword = (password) => password.length >= 6;
