import { formatCurrency } from '../../utils/format';

const ACCENT = {
  brand: 'text-brand-600 dark:text-brand-400',
  green: 'text-emerald-600 dark:text-emerald-400',
  red: 'text-rose-600 dark:text-rose-400',
  yellow: 'text-amber-600 dark:text-amber-400'
};

const StatCard = ({ title, value, trend, accent = 'brand' }) => (
  <div className="card-glass rounded-2xl p-4 shadow-sm">
    <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{title}</p>
    <div className="mt-2 flex items-end justify-between">
      <p className={`text-2xl font-display ${ACCENT[accent] || ACCENT.brand}`}>
        {formatCurrency(value)}
      </p>
      {trend ? <span className="text-xs text-slate-500">{trend}</span> : null}
    </div>
  </div>
);

export default StatCard;
