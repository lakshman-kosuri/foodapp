export const isEmail = (v='') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).toLowerCase());
export const minLen = (v='', n=1) => String(v).trim().length >= n;
