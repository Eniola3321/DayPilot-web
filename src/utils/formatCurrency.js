/**
 * Currency formatting utility
 */
export const formatCurrency = (amount, currency = 'NGN') => {
  const numericAmount = typeof amount === 'number' ? amount : parseFloat(amount) || 0;
  
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'NGN',
      maximumFractionDigits: 2,
    }).format(numericAmount);
  } catch {
    return `${currency || 'NGN'} ${numericAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
};
