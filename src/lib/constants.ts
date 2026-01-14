export const COPPERX_API_BASE_URL = 'https://api.copperx.dev/api/v1';

export const CURRENCY_UNITS = {
  usdc: 1_000_000, // 1 USDC = 1,000,000 units
  usdt: 1_000_000,
  dai: 1_000_000_000_000_000_000, // 18 decimals
} as const;

export const formatAmount = (amount: string, currency: string = 'usdc'): string => {
  const numAmount = parseInt(amount);
  const divisor = CURRENCY_UNITS[currency as keyof typeof CURRENCY_UNITS] || CURRENCY_UNITS.usdc;
  return (numAmount / divisor).toFixed(2);
};

export const parseAmount = (amount: number, currency: string = 'usdc'): string => {
  const multiplier = CURRENCY_UNITS[currency as keyof typeof CURRENCY_UNITS] || CURRENCY_UNITS.usdc;
  return (amount * multiplier).toString();
};
