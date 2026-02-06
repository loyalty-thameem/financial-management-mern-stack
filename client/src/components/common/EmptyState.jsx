const EmptyState = ({ title, description, action }) => (
  <div className="rounded-2xl border border-dashed border-slate-300/60 bg-white/60 p-6 text-center dark:border-slate-700 dark:bg-slate-900/50">
    <h3 className="font-display text-base font-semibold">{title}</h3>
    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{description}</p>
    {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
  </div>
);

export default EmptyState;
