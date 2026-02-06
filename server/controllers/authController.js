const yup = require('yup');
const User = require('../models/User');
const { signAccessToken, signRefreshToken, setRefreshCookie } = require('../utils/token');

const registerSchema = yup.object({
  name: yup.string().min(2).max(80).required(),
  email: yup.string().email().required(),
  password: yup.string().min(6).required()
});

const loginSchema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().required()
});

const register = async (req, res, next) => {
  try {
    const data = await registerSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    const exists = await User.findOne({ email: data.email });
    if (exists) {
      return res.status(400).json({ message: 'Email already in use' });
    }
    const user = await User.create(data);
    const accessToken = signAccessToken(user._id);
    const refreshToken = signRefreshToken(user._id);
    setRefreshCookie(res, refreshToken);
    res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      accessToken
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation failed', errors: err.errors });
    }
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const data = await loginSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    const user = await User.findOne({ email: data.email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    if (user.isBlocked) {
      return res.status(403).json({ message: 'User is blocked' });
    }
    const match = await user.matchPassword(data.password);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const accessToken = signAccessToken(user._id);
    const refreshToken = signRefreshToken(user._id);
    setRefreshCookie(res, refreshToken);
    res.json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      accessToken
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation failed', errors: err.errors });
    }
    next(err);
  }
};

const refresh = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      return res.status(401).json({ message: 'No refresh token' });
    }
    const decoded = require('jsonwebtoken').verify(token, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }
    if (user.isBlocked) {
      return res.status(403).json({ message: 'User is blocked' });
    }
    const accessToken = signAccessToken(user._id);
    res.json({ accessToken });
  } catch (err) {
    return res.status(401).json({ message: 'Refresh token invalid or expired' });
  }
};

const logout = async (req, res) => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  });
  res.json({ message: 'Logged out' });
};

const me = async (req, res) => {
  res.json({ user: req.user });
};

module.exports = { register, login, refresh, logout, me };
