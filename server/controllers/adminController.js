const User = require('../models/User');
const Transaction = require('../models/Transaction');

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

const blockUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked: true },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

const unblockUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked: false },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

const platformStats = async (req, res, next) => {
  try {
    const users = await User.countDocuments();
    const transactions = await Transaction.countDocuments();
    const agg = await Transaction.aggregate([
      {
        $group: {
          _id: null,
          income: {
            $sum: {
              $cond: [{ $in: ['$type', ['income', 'salary', 'credit']] }, '$amount', 0]
            }
          },
          expense: {
            $sum: {
              $cond: [{ $in: ['$type', ['expense', 'debit']] }, '$amount', 0]
            }
          }
        }
      }
    ]);
    const totals = agg[0] || { income: 0, expense: 0 };
    res.json({ users, transactions, totals, balance: totals.income - totals.expense });
  } catch (err) {
    next(err);
  }
};

module.exports = { getUsers, blockUser, unblockUser, platformStats };
