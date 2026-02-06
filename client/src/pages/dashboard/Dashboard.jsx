import { useEffect, useMemo, useState } from 'react';
import AppShell from '../../components/layout/AppShell';
import StatCard from '../../components/common/StatCard';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import CategoryPieChart from '../../components/charts/CategoryPieChart';
import MonthlyBarChart from '../../components/charts/MonthlyBarChart';
import TrendLineChart from '../../components/charts/TrendLineChart';
import { fetchTransactions } from '../../services/transactions';
import { fetchCategories } from '../../services/categories';
import { buildMonthlySeries, buildTrendSeries, filterByRange } from '../../utils/analytics';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [range, setRange] = useState('month');

  const load = async () => {
    setLoading(true);
    const [txRes, catRes] = await Promise.all([fetchTransactions(), fetchCategories()]);
    setTransactions(txRes.items || []);
    setCategories(catRes.items || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => filterByRange(transactions, range), [transactions, range]);

  const totals = useMemo(() => {
    return filtered.reduce(
      (acc, t) => {
        if (['income', 'salary', 'credit'].includes(t.type)) acc.income += t.amount;
        else acc.expense += t.amount;
        acc.balance = acc.income - acc.expense;
        acc.savings = acc.balance * 0.2;
        return acc;
      },
      { income: 0, expense: 0, balance: 0, savings: 0 }
    );
  }, [filtered]);

  const categoryData = useMemo(() => {
    const colorMap = new Map(categories.map((c) => [c.name, c.color]));
    const map = new Map();
    filtered.forEach((t) => {
      if (['expense', 'debit'].includes(t.type)) {
        const key = t.category;
        const current = map.get(key) || { category: key, amount: 0, color: colorMap.get(key) };
        current.amount += t.amount;
        map.set(key, current);
      }
    });
    return Array.from(map.values());
  }, [filtered, categories]);

  const monthlySeries = useMemo(() => buildMonthlySeries(transactions, 6), [transactions]);
  const trendSeries = useMemo(() => buildTrendSeries(transactions, 14), [transactions]);

  return (
    <AppShell>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="section-title">Dashboard</h3>
            <select className="input-base w-40" value={range} onChange={(e) => setRange(e.target.value)}>
              <option value="day">Today</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
              <option value="all">All Time</option>
            </select>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Total Balance" value={totals.balance} accent="brand" />
            <StatCard title="Monthly Income" value={totals.income} accent="green" />
            <StatCard title="Monthly Expense" value={totals.expense} accent="red" />
            <StatCard title="Estimated Savings" value={totals.savings} accent="yellow" />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card-glass rounded-2xl p-4">
              <h4 className="section-title">Category Spend</h4>
              <div className="mt-4">
                {categoryData.length ? (
                  <CategoryPieChart data={categoryData} />
                ) : (
                  <p className="text-sm text-slate-500">No expense data yet.</p>
                )}
              </div>
            </div>
            <div className="card-glass rounded-2xl p-4">
              <h4 className="section-title">Monthly Summary</h4>
              <div className="mt-4">
                <MonthlyBarChart
                  labels={monthlySeries.labels}
                  income={monthlySeries.income}
                  expense={monthlySeries.expense}
                />
              </div>
            </div>
          </div>
          <div className="card-glass rounded-2xl p-4">
            <h4 className="section-title">Balance Trend</h4>
            <div className="mt-4">
              <TrendLineChart labels={trendSeries.labels} balance={trendSeries.balance} />
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
};

export default Dashboard;
