require('dotenv').config();
const dayjs = require('dayjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Transaction = require('../models/Transaction');

const seed = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    await Category.deleteMany();
    await Transaction.deleteMany();

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@finance.local',
      password: 'Admin1234',
      role: 'admin'
    });

    const user = await User.create({
      name: 'Demo User',
      email: 'demo@finance.local',
      password: 'Demo1234',
      role: 'user'
    });

    const categories = await Category.insertMany([
      { name: 'Groceries', color: '#16a34a', userId: user._id },
      { name: 'Rent', color: '#ef4444', userId: user._id },
      { name: 'Salary', color: '#0ea5e9', userId: user._id },
      { name: 'Investment', color: '#8b5cf6', userId: user._id },
      { name: 'Dining', color: '#f59e0b', userId: user._id }
    ]);

    const now = dayjs();
    const transactions = [
      {
        userId: user._id,
        type: 'salary',
        category: 'Salary',
        amount: 3500,
        paymentMode: 'bank',
        notes: 'Monthly salary',
        date: now.startOf('month').add(2, 'day').toDate()
      },
      {
        userId: user._id,
        type: 'expense',
        category: 'Rent',
        amount: 1200,
        paymentMode: 'bank',
        notes: 'Apartment rent',
        date: now.startOf('month').add(3, 'day').toDate()
      },
      {
        userId: user._id,
        type: 'expense',
        category: 'Groceries',
        amount: 180,
        paymentMode: 'card',
        notes: 'Weekly groceries',
        date: now.startOf('month').add(5, 'day').toDate()
      },
      {
        userId: user._id,
        type: 'income',
        category: 'Investment',
        amount: 450,
        paymentMode: 'bank',
        notes: 'Dividends',
        date: now.startOf('month').add(7, 'day').toDate()
      },
      {
        userId: user._id,
        type: 'expense',
        category: 'Dining',
        amount: 65,
        paymentMode: 'upi',
        notes: 'Dinner with friends',
        date: now.startOf('month').add(9, 'day').toDate()
      }
    ];

    await Transaction.insertMany(transactions);

    console.log('Seed data inserted');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
