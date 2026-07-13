import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const ExpenseForm = ({ onAddExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount || !category || !date) return;

    onAddExpense({
      description,
      amount: parseFloat(amount),
      category,
      date
    });

    setDescription('');
    setAmount('');
    setCategory('');
    setDate('');
  };

  return (
    <div className="surface-card">
      <h3 className="surface-title">Record Transaction</h3>
      <form onSubmit={handleSubmit} className="interactive-form">
        <div className="input-group">
          <label>Description</label>
          <input 
            type="text" 
            required
            value={description} 
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., developers,equipments"
          />
        </div>

        <div className="form-row">
          <div className="input-group flex-1">
            <label>Value (₹ INR)</label>
            <input 
              type="number" 
              step="0.01" 
              min="0.01"
              required
              value={amount} 
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
            />
          </div>
          <div className="input-group flex-1">
            <label>Classification</label>
            <select required value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Choose Class...</option>
              <option value="Food">Food & Dining</option>
              <option value="Housing">Housing & Utilities</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Utilities">Tech & Operations</option>
              <option value="Other">Miscellaneous</option>
            </select>
          </div>
        </div>

        <div className="input-group">
          <label>Execution Date</label>
          <input 
            type="date" 
            required
            value={date} 
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-submit">
          <PlusCircle size={18} />
          <span>Commit Funds</span>
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;