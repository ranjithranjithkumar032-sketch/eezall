
export function formatCurrency(value: string | number): string {
  const amount = Number(value || 0);

  return `₹${amount.toLocaleString('en-IN')}`;
}
