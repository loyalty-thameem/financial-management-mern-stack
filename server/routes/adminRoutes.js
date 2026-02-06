const express = require('express');
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');
const { getUsers, blockUser, unblockUser, platformStats } = require('../controllers/adminController');

const router = express.Router();

router.use(protect, adminOnly);

router.get('/users', getUsers);
router.put('/users/:id/block', blockUser);
router.put('/users/:id/unblock', unblockUser);
router.get('/stats', platformStats);

module.exports = router;
