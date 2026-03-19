const BudgetSummary = ({ budget, totalSpent, remaining, isOverBudget }) => {
  // Display empty state when no expenses
  const hasExpenses = totalSpent > 0;

  return (
    <div className="budget-summary">
      <h2>Budget Summary</h2>
      
      {!hasExpenses ? (
        <p className="empty-state">No expenses have been recorded yet.</p>
      ) : (
        <div className="budget-details">
          <div className="budget-item">
            <span className="label">Total Budget:</span>
            <span className="value">${budget.toFixed(2)}</span>
          </div>
          
          <div className="budget-item">
            <span className="label">Total Spent:</span>
            <span className="value">${totalSpent.toFixed(2)}</span>
          </div>
          
          <div className="budget-item">
            <span className="label">Remaining Budget:</span>
            <span className={`value ${remaining < 0 ? 'warning' : ''}`}>
              ${remaining.toFixed(2)}
            </span>
          </div>
          
          {isOverBudget && (
            <div className="over-budget-warning">
              ⚠️ Warning: Project is over budget by ${Math.abs(remaining).toFixed(2)}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BudgetSummary;
