const yup = require('yup');
const Transaction = require('../models/Transaction');

const transactionSchema = yup.object({
  type: yup.string().oneOf(['debit', 'credit', 'income', 'expense', 'salary']).required(),
  category: yup.string().required(),
  amount: yup.number().min(0).required(),
  paymentMode: yup.string().oneOf(['cash', 'bank', 'upi', 'card']).required(),
  notes: yup.string().max(500).nullable(),
  date: yup.date().required()
});

const buildFilters = (req) => {
  const filters = { userId: req.user._id };
  const { type, paymentMode, from, to, search } = req.query;
  if (type) filters.type = type;
  if (paymentMode) filters.paymentMode = paymentMode;
  if (from || to) {
    filters.date = {};
    if (from) filters.date.$gte = new Date(from);
    if (to) filters.date.$lte = new Date(to);
  }
  if (search) {
    filters.$or = [
      { notes: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } }
    ];
    if (!Number.isNaN(Number(search))) {
      filters.$or.push({ amount: Number(search) });
    }
  }
  return filters;
};

const getTransactions = async (req, res, next) => {
  try {
    const filters = buildFilters(req);
    const sortBy = req.query.sortBy || 'date';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
    const items = await Transaction.find(filters).sort({ [sortBy]: sortOrder });
    res.json({ items });
  } catch (err) {
    next(err);
  }
};

const getTransaction = async (req, res, next) => {
  try {
    const item = await Transaction.findOne({ _id: req.params.id, userId: req.user._id });
    if (!item) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ item });
  } catch (err) {
    next(err);
  }
};

const createTransaction = async (req, res, next) => {
  try {
    const data = await transactionSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    const item = await Transaction.create({ ...data, userId: req.user._id });
    res.status(201).json({ item });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation failed', errors: err.errors });
    }
    next(err);
  }
};

const updateTransaction = async (req, res, next) => {
  try {
    const data = await transactionSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    const item = await Transaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      data,
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ item });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation failed', errors: err.errors });
    }
    next(err);
  }
};

const deleteTransaction = async (req, res, next) => {
  try {
    const item = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!item) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ message: 'Transaction deleted' });
  } catch (err) {
    next(err);
  }
};

const getSummary = async (req, res, next) => {
  try {
    const filters = buildFilters(req);
    const items = await Transaction.find(filters);
    const totals = items.reduce(
      (acc, t) => {
        if (t.type === 'income' || t.type === 'salary' || t.type === 'credit') {
          acc.income += t.amount;
        } else {
          acc.expense += t.amount;
        }
        acc.balance = acc.income - acc.expense;
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
    res.json({ totals });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary
};
