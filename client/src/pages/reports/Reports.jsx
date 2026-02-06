import { useEffect, useMemo, useState } from 'react';
import AppShell from '../../components/layout/AppShell';
import { fetchTransactions } from '../../services/transactions';
import { exportToExcel, exportToPDF } from '../../utils/export';
import { formatCurrency, getRangeLabel } from '../../utils/format';

const Reports = () => {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ from: '', to: '' });

  const load = async () => {
    const res = await fetchTransactions({ from: filters.from, to: filters.to });
    setItems(res.items || []);
  };

  useEffect(() => {
    load();
  }, [filters.from, filters.to]);

  const summary = useMemo(() => {
    return items.reduce(
      (acc, t) => {
        if (['income', 'salary', 'credit'].includes(t.type)) acc.income += t.amount;
        else acc.expense += t.amount;
        acc.balance = acc.income - acc.expense;
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
  }, [items]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="section-title">Reports</h3>
          <div className="flex flex-wrap gap-2">
            <button className="btn-primary" type="button" onClick={() => exportToPDF(items, summary)}>
              Export PDF
            </button>
            <button className="btn-secondary" type="button" onClick={() => exportToExcel(items, summary)}>
              Export Excel
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-white/70 p-4 shadow-sm dark:bg-slate-900/70">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm font-semibold">From</label>
              <input
                className="input-base"
                type="date"
                value={filters.from}
                onChange={(e) => setFilters({ ...filters, from: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-semibold">To</label>
              <input
                className="input-base"
                type="date"
                value={filters.to}
                onChange={(e) => setFilters({ ...filters, to: e.target.value })}
              />
            </div>
            <div className="flex items-end">
              <p className="text-sm text-slate-500">{getRangeLabel(filters.from, filters.to)}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="card-glass rounded-2xl p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Income</p>
            <p className="mt-2 text-2xl font-display text-emerald-500">{formatCurrency(summary.income)}</p>
          </div>
          <div className="card-glass rounded-2xl p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Expense</p>
            <p className="mt-2 text-2xl font-display text-rose-500">{formatCurrency(summary.expense)}</p>
          </div>
          <div className="card-glass rounded-2xl p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Balance</p>
            <p className="mt-2 text-2xl font-display text-brand-500">{formatCurrency(summary.balance)}</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/50 bg-white/70 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100/70 text-left dark:bg-slate-800/70">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t._id} className="border-t border-slate-200/60 dark:border-slate-800">
                  <td className="px-4 py-3">{new Date(t.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 capitalize">{t.type}</td>
                  <td className="px-4 py-3">{t.category}</td>
                  <td className="px-4 py-3">{formatCurrency(t.amount)}</td>
                  <td className="px-4 py-3 uppercase">{t.paymentMode}</td>
                  <td className="px-4 py-3">{t.notes || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
};

export default Reports;
