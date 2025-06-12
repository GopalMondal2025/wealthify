interface Currency {
  code: string
  symbol: string
  name: string
}

export const formatCurrency = (amount: number, currency: Currency = { code: 'USD', symbol: '$', name: 'US Dollar' }): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.code,
  }).format(amount);
};

export const calculateTotal = (items: { amount: number }[]): number => {
  return items.reduce((sum, item) => sum + item.amount, 0);
};