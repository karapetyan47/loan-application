export function formatCurrency({
  amount,
  locale = 'en-US',
  currency = 'USD',
}: {
  amount: number;
  locale?: string;
  currency?: string;
}) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}
