import React from 'react';
import { Trash2, Inbox } from 'lucide-react';

const ExpenseList = ({ expenses, onDeleteExpense }) => {
  if (expenses.length === 0) {
    return (
      <div className="surface-card empty-state">
        <Inbox size={40} className="icon-fade" />
        <h4>Track your Expense</h4>
        <p>No transactions found</p>
      </div>
    );
  }

  const badgeStyles = {
    Food: { bg: '#fee2e2', text: '#ef4444' },
    Housing: { bg: '#fef3c7', text: '#d97706' },
    Entertainment: { bg: '#e0e7ff', text: '#4f46e5' },
    Utilities: { bg: '#d1fae5', text: '#059669' },
    Other: { bg: '#f3f4f6', text: '#4b5563' }
  };

  return (
    <div className="surface-card">
      <h3 className="surface-title">Transaction registery</h3>
      <div className="transaction-timeline">
        {expenses.map((expense) => {
          const badge = badgeStyles[expense.category] || badgeStyles.Other;
          return (
            <div key={expense._id} className="transaction-item">
              <div className="item-meta">
                <h4>{expense.description}</h4>
                <div className="tag-group">
                  <span 
                    className="category-badge" 
                    style={{ backgroundColor: badge.bg, color: badge.text }}
                  >
                    {expense.category}
                  </span>
                  <span className="date-badge">
                    {new Date(expense.date).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>
              <div className="item-action">
                <span className="item-amount">
                  -₹{expense.amount.toFixed(2)}
                </span>
                <button 
                  onClick={() => onDeleteExpense(expense._id)} 
                  className="btn-delete"
                  title="Purge Entry"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExpenseList;