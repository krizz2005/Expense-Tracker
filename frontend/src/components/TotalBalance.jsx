import React from 'react';
import { DollarSign, TrendingUp, PieChart } from 'lucide-react';

const TotalBalance = ({ expenses }) => {
  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  
  const categoryMap = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});
  
  const topCategory = Object.keys(categoryMap).reduce((a, b) => 
    categoryMap[a] > categoryMap[b] ? a : b, 'None'
  );

  return (
    <div className="metrics-grid">
      <div className="metric-card primary">
        <div className="card-header">
          <span>Aggregate Expenditure</span>
          <DollarSign size={20} className="icon-fade" />
        </div>
        <h2 className="card-value">${total.toFixed(2)}</h2>
      </div>

      <div className="metric-card">
        <div className="card-header">
          <span>Primary Cost</span>
          <TrendingUp size={20} style={{ color: '#10b981' }} />
        </div>
        <h2 className="card-value">{topCategory}</h2>
      </div>

      <div className="metric-card">
        <div className="card-header">
          <span>Transaction Footprint</span>
          <PieChart size={20} style={{ color: '#3b82f6' }} />
        </div>
        <h2 className="card-value">
          {expenses.length} <span className="value-label">Entries</span>
        </h2>
      </div>
    </div>
  );
};

export default TotalBalance;