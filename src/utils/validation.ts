export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (email: string): string | undefined => {
  if (!email) return 'Email is required';
  if (!EMAIL_REGEX.test(email)) return 'Please enter a valid email address';
  return undefined;
};

export const validatePassword = (password: string): string | undefined => {
  if (!password) return 'Password is required';
  if (password.length < 8) return 'Password must be at least 8 characters';
  return undefined;
};

export const validateCustomerName = (name: string): string | undefined => {
  if (!name || !name.trim()) return 'Customer name is required';
  return undefined;
};

export const validateAmount = (amount: number | string): string | undefined => {
  const num = Number(amount);
  if (!amount && amount !== 0) return 'Amount is required';
  if (Number.isNaN(num) || num <= 0) return 'Amount must be a positive number';
  return undefined;
};
