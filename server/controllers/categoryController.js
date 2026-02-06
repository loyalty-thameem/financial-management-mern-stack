const yup = require('yup');
const Category = require('../models/Category');

const categorySchema = yup.object({
  name: yup.string().min(2).max(60).required(),
  color: yup.string().required()
});

const getCategories = async (req, res, next) => {
  try {
    const items = await Category.find({ userId: req.user._id }).sort({ name: 1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const data = await categorySchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    const exists = await Category.findOne({ userId: req.user._id, name: data.name });
    if (exists) {
      return res.status(400).json({ message: 'Category already exists' });
    }
    const item = await Category.create({ ...data, userId: req.user._id });
    res.status(201).json({ item });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation failed', errors: err.errors });
    }
    next(err);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const data = await categorySchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    const item = await Category.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      data,
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Category not found' });
    res.json({ item });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation failed', errors: err.errors });
    }
    next(err);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const item = await Category.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!item) return res.status(404).json({ message: 'Category not found' });
    res.json({ message: 'Category deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };
