const Expense = require('../models/Expense');

const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    return res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Server Error: Unable to fetch expenses'
    });
  }
};

const addExpense = async (req, res) => {
  try {
    const { amount, description, category, date } = req.body;

    const newExpense = await Expense.create({
      amount,
      description,
      category,
      date
    });

    return res.status(201).json({
      success: true,
      data: newExpense
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        error: messages
      });
    }
    return res.status(500).json({
      success: false,
      error: 'Server Error: Unable to save expense'
    });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        error: 'No expense found with this ID'
      });
    }

    await expense.deleteOne();

    return res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Server Error: Unable to delete expense'
    });
  }
};

module.exports = {
  getExpenses,
  addExpense,
  deleteExpense
};