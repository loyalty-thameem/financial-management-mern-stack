import dayjs from 'dayjs';

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount || 0);

export const formatDate = (date) => dayjs(date).format('MMM D, YYYY');

export const formatDateTimeLocal = (date) => dayjs(date).format('YYYY-MM-DDTHH:mm');

export const getRangeLabel = (from, to) => {
  if (!from && !to) return 'All time';
  if (from && !to) return `From ${formatDate(from)}`;
  if (!from && to) return `Until ${formatDate(to)}`;
  return `${formatDate(from)} - ${formatDate(to)}`;
};
