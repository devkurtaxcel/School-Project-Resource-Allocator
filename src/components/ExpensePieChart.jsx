import React, { useMemo } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpensePieChart = ({ expenses, categories }) => {
  const chartData = useMemo(() => {
    if (!expenses || expenses.length === 0) return null;

    // Group expenses by category
    const categoryTotals = {};

    // Initialize with 0 for all known categories
    if (categories && categories.length > 0) {
      categories.forEach(cat => {
        categoryTotals[cat] = 0;
      });
    }
    categoryTotals['Uncategorized'] = 0;

    let totalSpent = 0;

    expenses.forEach(expense => {
      const amount = Number(expense.amount) || 0;
      totalSpent += amount;

      if (expense.category && categoryTotals[expense.category] !== undefined) {
        categoryTotals[expense.category] += amount;
      } else if (expense.category) {
        // Just in case there's an unknown category
        if (!categoryTotals[expense.category]) categoryTotals[expense.category] = 0;
        categoryTotals[expense.category] += amount;
      } else {
        categoryTotals['Uncategorized'] += amount;
      }
    });

    if (totalSpent === 0) return null;

    // Filter out categories with 0 amount to make chart cleaner
    const activeCategories = Object.keys(categoryTotals).filter(cat => categoryTotals[cat] > 0);

    // Generate colors - we can use an array of colors or generate based on index
    const backgroundColors = [
      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40',
      '#C9CBCF', '#7BC225', '#E55C8A', '#2E93fA'
    ];

    return {
      labels: activeCategories.map(cat => {
        const percentage = ((categoryTotals[cat] / totalSpent) * 100).toFixed(1);
        return `${cat} (${percentage}%)`;
      }),
      datasets: [
        {
          data: activeCategories.map(cat => categoryTotals[cat]),
          backgroundColor: activeCategories.map((_, i) => backgroundColors[i % backgroundColors.length]),
          borderWidth: 1,
        },
      ],
    };
  }, [expenses, categories]);

  if (!expenses || expenses.length === 0 || !chartData) {
    return (
      <div className="expense-pie-chart empty">
        <h2>Expense Breakdown</h2>
        <p className="empty-state">No expenses recorded yet. Add expenses to see breakdown.</p>
      </div>
    );
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.label || '';
            const value = context.parsed || 0;
            // The label already has percentage, but let's format the value as currency
            return `${label.split(' (')[0]}: $${value.toFixed(2)}`;
          }
        }
      }
    },
  };

  return (
    <div className="expense-pie-chart">
      <h2>Expense Breakdown</h2>
      <div className="chart-container" style={{ position: 'relative', height: '300px', width: '100%', display: 'flex', justifyContent: 'center' }}>
        <Pie data={chartData} options={options} />
      </div>
    </div>
  );
};

export default ExpensePieChart;
