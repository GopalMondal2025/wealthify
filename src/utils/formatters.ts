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

export const formatCurrencyWithMillions = (amount: number, currency: Currency = { code: 'USD', symbol: '$', name: 'US Dollar' }): string => {
  const absAmount = Math.abs(amount);
  
  if (absAmount >= 1000000) {
    const millionValue = amount / 1000000;
    const formattedValue = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.code,
      minimumFractionDigits: millionValue % 1 === 0 ? 0 : 1,
      maximumFractionDigits: 2,
    }).format(millionValue);
    
    return `${formattedValue}M`;
  }
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.code,
  }).format(amount);
};

export const calculateTotal = (items: { amount: number }[]): number => {
  return items.reduce((sum, item) => sum + item.amount, 0);
};