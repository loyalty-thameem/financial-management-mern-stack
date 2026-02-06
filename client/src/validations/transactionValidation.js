import * as yup from 'yup';

export const transactionSchema = yup.object({
  type: yup.string().required('Type is required'),
  category: yup.string().required('Category is required'),
  amount: yup
    .number()
    .typeError('Amount must be a number')
    .min(0, 'Amount cannot be negative')
    .max(1000000, 'Amount too large')
    .required('Amount is required'),
  paymentMode: yup.string().required('Payment mode is required'),
  notes: yup.string().max(500, 'Notes too long').nullable(),
  date: yup.date().required('Date is required'),
  recurring: yup.boolean().nullable(),
  recurringMonths: yup
    .number()
    .transform((value) => (Number.isNaN(value) ? undefined : value))
    .min(1, 'Minimum 1 month')
    .max(12, 'Maximum 12 months')
    .nullable()
});
