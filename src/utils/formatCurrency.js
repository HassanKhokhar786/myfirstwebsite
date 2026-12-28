// Helper arrow functions demonstrating JavaScript formatting utilities

export const formatCurrency = (amount) => {
  const numericValue = Number(amount) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(numericValue);
};

export const formatCategoryLabel = (category = '') =>
  category
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
