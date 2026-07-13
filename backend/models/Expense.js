const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Please add a amount'],
      min: [0.01, 'Amount must be greater than 0']
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      trim: true
    },
    date: {
      type: Date,
      required: [true, 'Please add a date'],
      default: Date.now
    }
  },
  {
    timestamps: true 
  }
);

module.exports = mongoose.model('Expense', ExpenseSchema);