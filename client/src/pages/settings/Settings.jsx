import { useEffect, useState } from 'react';
import AppShell from '../../components/layout/AppShell';
import Modal from '../../components/common/Modal';
import CategoryForm from '../../components/forms/CategoryForm';
import { fetchCategories, createCategory, updateCategory, deleteCategory } from '../../services/categories';
import { useAuth } from '../../context/AuthContext';
import { fetchUsers, blockUser, unblockUser, fetchPlatformStats } from '../../services/admin';

const Settings = () => {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formError, setFormError] = useState('');
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);

  const loadCategories = async () => {
    const res = await fetchCategories();
    setCategories(res.items || []);
  };

  const loadAdmin = async () => {
    if (user?.role !== 'admin') return;
    const [usersRes, statsRes] = await Promise.all([fetchUsers(), fetchPlatformStats()]);
    setUsers(usersRes.users || []);
    setStats(statsRes);
  };

  useEffect(() => {
    loadCategories();
    loadAdmin();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setFormError('');
    setOpen(true);
  };

  const onSubmit = async (payload) => {
    try {
      setFormError('');
      if (editing) {
        await updateCategory(editing._id, payload);
      } else {
        await createCategory(payload);
      }
      setOpen(false);
      await loadCategories();
    } catch (err) {
      setFormError(err?.response?.data?.message || 'Unable to save category.');
    }
  };

  const onDelete = async (id) => {
    await deleteCategory(id);
    await loadCategories();
  };

  const handleBlock = async (id, blocked) => {
    if (blocked) await unblockUser(id);
    else await blockUser(id);
    await loadAdmin();
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="section-title">Settings</h3>
          <button className="btn-primary" onClick={openCreate} type="button">
            Add Category
          </button>
        </div>

        <div className="rounded-2xl bg-white/70 p-4 shadow-sm dark:bg-slate-900/70">
          <h4 className="section-title">Categories</h4>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <div key={cat._id} className="flex items-center justify-between rounded-xl border border-slate-200/60 p-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-sm font-semibold">{cat.name}</span>
                </div>
                <div className="flex gap-2">
                  <button className="btn-ghost" onClick={() => { setEditing(cat); setOpen(true); }} type="button">
                    Edit
                  </button>
                  <button className="btn-ghost text-rose-500" onClick={() => onDelete(cat._id)} type="button">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {user?.role === 'admin' && (
          <div className="space-y-4 rounded-2xl bg-white/70 p-4 shadow-sm dark:bg-slate-900/70">
            <h4 className="section-title">Admin Panel</h4>
            {stats && (
              <div className="grid gap-3 md:grid-cols-3">
                <div className="card-glass rounded-xl p-3">
                  <p className="text-xs text-slate-500">Users</p>
                  <p className="text-xl font-display">{stats.users}</p>
                </div>
                <div className="card-glass rounded-xl p-3">
                  <p className="text-xs text-slate-500">Transactions</p>
                  <p className="text-xl font-display">{stats.transactions}</p>
                </div>
                <div className="card-glass rounded-xl p-3">
                  <p className="text-xs text-slate-500">Platform Balance</p>
                  <p className="text-xl font-display">{stats.balance}</p>
                </div>
              </div>
            )}
            <div className="overflow-x-auto rounded-xl border border-slate-200/60 dark:border-slate-800">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-100/70 text-left dark:bg-slate-800/70">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} className="border-t border-slate-200/60 dark:border-slate-800">
                      <td className="px-4 py-3">{u.name}</td>
                      <td className="px-4 py-3">{u.email}</td>
                      <td className="px-4 py-3 capitalize">{u.role}</td>
                      <td className="px-4 py-3">{u.isBlocked ? 'Blocked' : 'Active'}</td>
                      <td className="px-4 py-3">
                        <button className="btn-ghost" type="button" onClick={() => handleBlock(u._id, u.isBlocked)}>
                          {u.isBlocked ? 'Unblock' : 'Block'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Category' : 'New Category'}>
        {formError ? (
          <div className="mb-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-600 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
            {formError}
          </div>
        ) : null}
        <CategoryForm onSubmit={onSubmit} defaultValues={editing} />
      </Modal>
    </AppShell>
  );
};

export default Settings;
