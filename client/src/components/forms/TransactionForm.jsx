import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { transactionSchema } from '../../validations/transactionValidation';
import dayjs from 'dayjs';

const TransactionForm = ({
  categories,
  defaultValues,
  onSubmit,
  loading,
  submitLabel = 'Save',
  allowRecurring = false
}) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid, submitCount }
  } = useForm({
    resolver: yupResolver(transactionSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      type: defaultValues?.type || 'expense',
      category: defaultValues?.category || '',
      amount: defaultValues?.amount || '',
      paymentMode: defaultValues?.paymentMode || 'cash',
      notes: defaultValues?.notes || '',
      date: defaultValues?.date
        ? dayjs(defaultValues.date).format('YYYY-MM-DDTHH:mm')
        : dayjs().format('YYYY-MM-DDTHH:mm'),
      recurring: false,
      recurringMonths: 3
    }
  });

  const type = useWatch({ control, name: 'type' });
  const recurring = useWatch({ control, name: 'recurring' });
  const showError = (field) => (errors[field] && (submitCount > 0 || errors[field].type));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Type</label>
          <select className="input-base" {...register('type')}>
            <option value="debit">Debit</option>
            <option value="credit">Credit</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
            <option value="salary">Salary</option>
          </select>
          {showError('type') ? <p className="text-xs text-rose-500">{errors.type?.message}</p> : null}
        </div>
        <div>
          <label className="text-sm font-semibold">Category</label>
          <select className="input-base" {...register('category')}>
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
          {showError('category') ? <p className="text-xs text-rose-500">{errors.category?.message}</p> : null}
        </div>
        <div>
          <label className="text-sm font-semibold">Amount</label>
          <input className="input-base" type="number" step="0.01" {...register('amount')} />
          {showError('amount') ? <p className="text-xs text-rose-500">{errors.amount?.message}</p> : null}
        </div>
        <div>
          <label className="text-sm font-semibold">Payment Mode</label>
          <select className="input-base" {...register('paymentMode')}>
            <option value="cash">Cash</option>
            <option value="bank">Bank</option>
            <option value="upi">UPI</option>
            <option value="card">Card</option>
          </select>
          {showError('paymentMode') ? <p className="text-xs text-rose-500">{errors.paymentMode?.message}</p> : null}
        </div>
        <div>
          <label className="text-sm font-semibold">Date & Time</label>
          <input className="input-base" type="datetime-local" {...register('date')} />
          {showError('date') ? <p className="text-xs text-rose-500">{errors.date?.message}</p> : null}
        </div>
      </div>

      {allowRecurring && type === 'salary' && (
        <div className="grid gap-3 rounded-xl border border-slate-200/60 p-3 dark:border-slate-800 md:grid-cols-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...register('recurring')} />
            Create recurring salary
          </label>
          {recurring && (
            <div>
              <label className="text-sm font-semibold">Months to generate</label>
              <input className="input-base" type="number" {...register('recurringMonths')} />
              {showError('recurringMonths') ? (
                <p className="text-xs text-rose-500">{errors.recurringMonths?.message}</p>
              ) : null}
            </div>
          )}
        </div>
      )}

      <div>
        <label className="text-sm font-semibold">Notes</label>
        <textarea className="input-base" rows="3" {...register('notes')} />
        {showError('notes') ? <p className="text-xs text-rose-500">{errors.notes?.message}</p> : null}
      </div>
      <div className="flex justify-end">
        <button className="btn-primary" type="submit" disabled={!isValid || loading}>
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
