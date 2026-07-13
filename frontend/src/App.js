import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import MetricsPanel from './components/MetricsPanel';
import TotalBalance from './components/TotalBalance'; 
import { Wallet, AlertCircle } from 'lucide-react';

const API_URL = 'https://expense-tracker-olxo.onrender.com/api/expenses';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setExpenses(response.data.data);
      setError(null);
    } catch (err) {
      setError('Could not connect to the API server. Please check your backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const addExpense = async (expenseData) => {
    try {
      const response = await axios.post(API_URL, expenseData);
      setExpenses([response.data.data, ...expenses]);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to sync new expense.');
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setExpenses(expenses.filter((item) => item._id !== id));
    } catch (err) {
      alert('Failed to delete the selected item.');
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-icon">
            <Wallet size={24} />
          </div>
          <h1>LedgerFlow</h1>
        </div>
        <p className="header-subtitle">Personal Expense</p>
      </header>

      {error && (
        <div className="error-banner">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <TotalBalance expenses={expenses} />

      <MetricsPanel expenses={expenses} />

      <main className="dashboard-grid">
        <section className="grid-column">
          <ExpenseForm onAddExpense={addExpense} />
        </section>
        <section className="grid-column">
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>loading tracker Data...</p>
            </div>
          ) : (
            <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;