import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import AppShell from '../../components/layout/AppShell';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import TransactionForm from '../../components/forms/TransactionForm';
import { fetchTransactions, createTransaction, updateTransaction, deleteTransaction } from '../../services/transactions';
import { fetchCategories } from '../../services/categories';
import { formatCurrency, formatDate } from '../../utils/format';
import useDebounce from '../../hooks/useDebounce';

const Transactions = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formError, setFormError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    paymentMode: '',
    sortBy: 'date',
    sortOrder: 'desc',
    from: '',
    to: ''
  });

  const debouncedSearch = useDebounce(filters.search, 400);

  const load = async () => {
    setLoading(true);
    const [txRes, catRes] = await Promise.all([fetchTransactions({ ...filters, search: debouncedSearch }), fetchCategories()]);
    setItems(txRes.items || []);
    setCategories(catRes.items || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [debouncedSearch, filters.type, filters.paymentMode, filters.sortBy, filters.sortOrder, filters.from, filters.to]);

  const openCreate = () => {
    setEditing(null);
    setFormError('');
    setOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setFormError('');
    setOpen(true);
  };

  const onSubmit = async (payload) => {
    try {
      setFormError('');
      const formatted = {
        ...payload,
        amount: Number(payload.amount),
        date: new Date(payload.date)
      };

      if (editing) {
        await updateTransaction(editing._id, formatted);
      } else if (formatted.type === 'salary' && formatted.recurring) {
        const count = Number(formatted.recurringMonths) || 1;
        const baseDate = dayjs(formatted.date);
        const tasks = [];
        for (let i = 0; i < count; i += 1) {
          tasks.push(
            createTransaction({
              ...formatted,
              date: baseDate.add(i, 'month').toDate()
            })
          );
        }
        await Promise.all(tasks);
      } else {
        await createTransaction(formatted);
      }

      setOpen(false);
      await load();
    } catch (err) {
      setFormError(err?.response?.data?.message || 'Unable to save transaction.');
    }
  };

  const onDelete = async (id) => {
    await deleteTransaction(id);
    await load();
  };

  const totals = useMemo(() => {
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
          <h3 className="section-title">Transactions</h3>
          <button className="btn-primary" onClick={openCreate} type="button">
            Add Transaction
          </button>
        </div>

        <div className="grid gap-3 rounded-2xl bg-white/70 p-4 shadow-sm dark:bg-slate-900/70 md:grid-cols-2 xl:grid-cols-4">
          <input
            className="input-base"
            placeholder="Search notes, category, amount"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <select className="input-base" value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
            <option value="">All Types</option>
            <option value="debit">Debit</option>
            <option value="credit">Credit</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
            <option value="salary">Salary</option>
          </select>
          <select
            className="input-base"
            value={filters.paymentMode}
            onChange={(e) => setFilters({ ...filters, paymentMode: e.target.value })}
          >
            <option value="">All Payment Modes</option>
            <option value="cash">Cash</option>
            <option value="bank">Bank</option>
            <option value="upi">UPI</option>
            <option value="card">Card</option>
          </select>
          <select
            className="input-base"
            value={`${filters.sortBy}:${filters.sortOrder}`}
            onChange={(e) => {
              const [sortBy, sortOrder] = e.target.value.split(':');
              setFilters({ ...filters, sortBy, sortOrder });
            }}
          >
            <option value="date:desc">Date (Newest)</option>
            <option value="date:asc">Date (Oldest)</option>
            <option value="amount:desc">Amount (High to Low)</option>
            <option value="amount:asc">Amount (Low to High)</option>
          </select>
          <input
            className="input-base"
            type="date"
            value={filters.from}
            onChange={(e) => setFilters({ ...filters, from: e.target.value })}
          />
          <input
            className="input-base"
            type="date"
            value={filters.to}
            onChange={(e) => setFilters({ ...filters, to: e.target.value })}
          />
          <div className="col-span-full flex flex-wrap gap-3 text-sm text-slate-500">
            <span>Income: {formatCurrency(totals.income)}</span>
            <span>Expense: {formatCurrency(totals.expense)}</span>
            <span>Balance: {formatCurrency(totals.balance)}</span>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            <div className="skeleton h-12" />
            <div className="skeleton h-12" />
            <div className="skeleton h-12" />
          </div>
        ) : items.length ? (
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
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((t) => (
                  <tr key={t._id} className="border-t border-slate-200/60 dark:border-slate-800">
                    <td className="px-4 py-3">{formatDate(t.date)}</td>
                    <td className="px-4 py-3 capitalize">{t.type}</td>
                    <td className="px-4 py-3">{t.category}</td>
                    <td className="px-4 py-3">{formatCurrency(t.amount)}</td>
                    <td className="px-4 py-3 uppercase">{t.paymentMode}</td>
                    <td className="px-4 py-3">{t.notes || '-'}</td>
                    <td className="px-4 py-3 space-x-2">
                      <button className="btn-ghost" type="button" onClick={() => openEdit(t)}>
                        Edit
                      </button>
                      <button className="btn-ghost text-rose-500" type="button" onClick={() => onDelete(t._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="No transactions"
            description="Start by adding your first transaction."
            action={<button className="btn-primary" onClick={openCreate}>Add transaction</button>}
          />
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Transaction' : 'New Transaction'}>
        {formError ? (
          <div className="mb-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-600 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
            {formError}
          </div>
        ) : null}
        <TransactionForm
          categories={categories}
          defaultValues={editing}
          onSubmit={onSubmit}
          submitLabel={editing ? 'Update' : 'Create'}
          allowRecurring={!editing}
        />
      </Modal>
    </AppShell>
  );
};

export default Transactions;
