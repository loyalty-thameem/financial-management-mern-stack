import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/reports', label: 'Reports' },
  { to: '/settings', label: 'Settings' }
];

const Sidebar = () => (
  <aside className="hidden h-full w-64 flex-col border-r border-slate-200/60 bg-white/70 p-6 dark:border-slate-800 dark:bg-slate-900/70 lg:flex">
    <div className="font-display text-xl">Finance Manager</div>
    <nav className="mt-8 space-y-2">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `block rounded-lg px-3 py-2 text-sm font-semibold ${
              isActive
                ? 'bg-brand-600 text-white'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
