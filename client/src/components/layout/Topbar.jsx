import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const Topbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex flex-col gap-3 rounded-2xl border border-white/50 bg-white/70 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Welcome back</p>
        <h2 className="font-display text-xl">{user?.name || 'User'}</h2>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button className="btn-ghost" onClick={toggleTheme} type="button">
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <button className="btn-secondary" onClick={logout} type="button">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Topbar;
