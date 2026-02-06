import dayjs from 'dayjs';

export const groupByCategory = (transactions) => {
  const map = new Map();
  transactions.forEach((t) => {
    const key = t.category;
    const current = map.get(key) || { category: key, amount: 0, color: t.color };
    current.amount += t.amount;
    map.set(key, current);
  });
  return Array.from(map.values());
};

export const buildMonthlySeries = (transactions, months = 6) => {
  const labels = [];
  const income = [];
  const expense = [];
  for (let i = months - 1; i >= 0; i -= 1) {
    const label = dayjs().subtract(i, 'month').format('MMM');
    labels.push(label);
    const monthTransactions = transactions.filter((t) =>
      dayjs(t.date).isSame(dayjs().subtract(i, 'month'), 'month')
    );
    const totalIncome = monthTransactions
      .filter((t) => ['income', 'salary', 'credit'].includes(t.type))
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = monthTransactions
      .filter((t) => ['expense', 'debit'].includes(t.type))
      .reduce((sum, t) => sum + t.amount, 0);
    income.push(totalIncome);
    expense.push(totalExpense);
  }
  return { labels, income, expense };
};

export const buildTrendSeries = (transactions, days = 14) => {
  const labels = [];
  const balance = [];
  let running = 0;
  for (let i = days - 1; i >= 0; i -= 1) {
    const day = dayjs().subtract(i, 'day');
    labels.push(day.format('MMM D'));
    const dayTransactions = transactions.filter((t) => dayjs(t.date).isSame(day, 'day'));
    dayTransactions.forEach((t) => {
      if (['income', 'salary', 'credit'].includes(t.type)) running += t.amount;
      else running -= t.amount;
    });
    balance.push(running);
  }
  return { labels, balance };
};

export const filterByRange = (transactions, range) => {
  if (!range) return transactions;
  const now = dayjs();
  if (range === 'day') {
    return transactions.filter((t) => dayjs(t.date).isSame(now, 'day'));
  }
  if (range === 'month') {
    return transactions.filter((t) => dayjs(t.date).isSame(now, 'month'));
  }
  if (range === 'year') {
    return transactions.filter((t) => dayjs(t.date).isSame(now, 'year'));
  }
  return transactions;
};
