const express = require('express');
const mongoose = require('mongoose');
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const User = require('../models/User');

const router = express.Router();

// All analytics routes require authentication
router.use(auth);

/**
 * Build a dynamic $match filter from query params.
 * Applies: startDate, endDate, category, status.
 * Always scopes to the requesting user's orders.
 */
const buildOrderFilter = (query, userId) => {
  const filter = { user: new mongoose.Types.ObjectId(userId) };

  if (query.startDate || query.endDate) {
    filter.createdAt = {};
    if (query.startDate) filter.createdAt.$gte = new Date(query.startDate);
    if (query.endDate) filter.createdAt.$lte = new Date(query.endDate);
  }

  if (query.category) filter.category = query.category;
  if (query.status) filter.status = query.status;

  return filter;
};

// GET /api/analytics/revenue-trend
// Revenue grouped by month, sum of totalAmount
router.get('/revenue-trend', async (req, res) => {
  try {
    const filter = buildOrderFilter(req.query, req.user.id);

    const data = await Order.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          revenue: { $sum: '$totalAmount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      {
        $project: {
          _id: 0,
          month: {
            $concat: [
              { $toString: '$_id.year' },
              '-',
              {
                $cond: [
                  { $lt: ['$_id.month', 10] },
                  { $concat: ['0', { $toString: '$_id.month' }] },
                  { $toString: '$_id.month' },
                ],
              },
            ],
          },
          revenue: { $round: ['$revenue', 2] },
        },
      },
    ]);

    res.json(data);
  } catch (err) {
    console.error('Revenue trend error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/analytics/sales-by-category
// Total revenue grouped by product category
router.get('/sales-by-category', async (req, res) => {
  try {
    const filter = buildOrderFilter(req.query, req.user.id);

    const data = await Order.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$category',
          totalSales: { $sum: '$totalAmount' },
        },
      },
      { $sort: { totalSales: -1 } },
      {
        $project: {
          _id: 0,
          category: '$_id',
          totalSales: { $round: ['$totalSales', 2] },
        },
      },
    ]);

    res.json(data);
  } catch (err) {
    console.error('Sales by category error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/analytics/orders-by-status
// Count of orders grouped by status
router.get('/orders-by-status', async (req, res) => {
  try {
    const filter = buildOrderFilter(req.query, req.user.id);

    const data = await Order.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      {
        $project: {
          _id: 0,
          status: '$_id',
          count: 1,
        },
      },
    ]);

    res.json(data);
  } catch (err) {
    console.error('Orders by status error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/analytics/top-products
// Top 5 products by revenue
router.get('/top-products', async (req, res) => {
  try {
    const filter = buildOrderFilter(req.query, req.user.id);

    const data = await Order.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$productName',
          totalRevenue: { $sum: '$totalAmount' },
          totalOrders: { $sum: 1 },
        },
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: 5 },
      {
        $project: {
          _id: 0,
          product: '$_id',
          totalRevenue: { $round: ['$totalRevenue', 2] },
          totalOrders: 1,
        },
      },
    ]);

    res.json(data);
  } catch (err) {
    console.error('Top products error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/analytics/user-growth
// User registration count grouped by month — ADMIN ONLY
router.get('/user-growth', async (req, res) => {
  try {
    // Check admin role
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }

    // Build date filter for Users collection
    const dateFilter = {};
    if (req.query.startDate || req.query.endDate) {
      dateFilter.createdAt = {};
      if (req.query.startDate) dateFilter.createdAt.$gte = new Date(req.query.startDate);
      if (req.query.endDate) dateFilter.createdAt.$lte = new Date(req.query.endDate);
    }

    const data = await User.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      {
        $project: {
          _id: 0,
          month: {
            $concat: [
              { $toString: '$_id.year' },
              '-',
              {
                $cond: [
                  { $lt: ['$_id.month', 10] },
                  { $concat: ['0', { $toString: '$_id.month' }] },
                  { $toString: '$_id.month' },
                ],
              },
            ],
          },
          count: 1,
        },
      },
    ]);

    res.json(data);
  } catch (err) {
    console.error('User growth error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
