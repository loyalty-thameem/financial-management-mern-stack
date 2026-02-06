import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/reports', label: 'Reports' },
  { to: '/settings', label: 'Settings' }
];

const MobileNav = () => (
  <nav className="fixed bottom-4 left-1/2 z-40 w-[92%] -translate-x-1/2 rounded-2xl bg-white/90 p-2 shadow-lg backdrop-blur dark:bg-slate-900/90 lg:hidden">
    <div className="grid grid-cols-4 gap-2 text-xs">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `rounded-xl px-2 py-2 text-center font-semibold ${
              isActive
                ? 'bg-brand-600 text-white'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </div>
  </nav>
);

export default MobileNav;
