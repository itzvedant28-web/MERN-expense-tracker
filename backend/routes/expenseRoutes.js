const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const Product = require('../models/Product');

// GET all logged expenses (newest first)
router.get('/expenses', async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch expenses' });
  }
});

// GET all remembered products for auto-fill
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find().sort({ displayName: 1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products' });
  }
});

// POST a new expense AND remember its cost for future entries
router.post('/expenses', async (req, res) => {
  try {
    const { item, cost } = req.body;
    const cleanItem = item?.trim();
    const numericCost = Number(cost);

    if (!cleanItem || Number.isNaN(numericCost) || numericCost < 0) {
      return res.status(400).json({ message: 'Please provide a valid item and cost' });
    }

    // 1. Add entry to the expense list
    const newExpense = await Expense.create({
      item: cleanItem,
      cost: numericCost,
    });

    // 2. Save or update the remembered product cost (upsert)
    const savedProduct = await Product.findOneAndUpdate(
      { name: cleanItem.toLowerCase() },
      { displayName: cleanItem, defaultCost: numericCost },
      { upsert: true, new: true }
    );

    res.status(201).json({ expense: newExpense, product: savedProduct });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save expense' });
  }
});

// DELETE an expense entry by ID
router.delete('/expenses/:id', async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete expense' });
  }
});

module.exports = router;