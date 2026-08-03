const getRandomChar = (charset: string): string => {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return charset[array[0] % charset.length];
};
const generatePassword = (length = 8): string => {
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*';
  const all = lower + upper + numbers + symbols;

  // Ensures at least one character from each category
  const required = [
    getRandomChar(lower),
    getRandomChar(upper),
    getRandomChar(numbers),
    getRandomChar(symbols),
  ];

  // Fills the password to the requested length
  while (required.length < length) {
    required.push(getRandomChar(all));
  }

  // Cryptographically secure shuffle (Fisher-Yates)
  for (let i = required.length - 1; i > 0; i--) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    const j = array[0] % (i + 1);
    [required[i], required[j]] = [required[j], required[i]];
  }

  return required.join('');
};

export default generatePassword;
