const ExpenseSwipeAllocator = ({
  currentExpense,
  currentCategory,
  uncategorizedCount,
  currentPosition,
  isComplete,
  onNextCategory,
  onPreviousCategory,
  onAssignCategory,
  onSkip
}) => {
  // Hide interface when no uncategorized expenses
  if (uncategorizedCount === 0) {
    return null;
  }

  // Display completion message when isComplete is true
  if (isComplete) {
    return (
      <div className="success-message" style={{
        padding: '20px',
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.1))',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#6ee7b7' }}>
          All Expenses Categorized!
        </h3>
        <p style={{ margin: 0, color: '#a7f3d0' }}>
          You have successfully categorized all uncategorized expenses.
        </p>
      </div>
    );
  }

  // Display current expense details and category assignment interface
  return (
    <div className="swipe-allocator">
      <h3 style={{ margin: '0 0 15px 0' }}>Categorize Expenses</h3>

      {/* Progress indicator */}
      <div className="progress-stats">
        {currentPosition} of {uncategorizedCount} expenses categorized
      </div>

      {/* Current expense details */}
      {currentExpense && (
        <div className="expense-item">
          <div>
            <div style={{ marginBottom: '8px' }}>
              <strong>Description:</strong> {currentExpense.description}
            </div>
            <div style={{ marginBottom: '8px' }}>
              <strong>Amount:</strong> <span className="text-secondary">${currentExpense.amount.toFixed(2)}</span>
            </div>
            <div style={{ marginBottom: '8px' }}>
              <strong>Paid By:</strong> {currentExpense.paidBy}
            </div>
            <div>
              <strong>Date:</strong> {currentExpense.date}
            </div>
          </div>
        </div>
      )}

      {/* Category selection with Previous and Next buttons */}
      <div className="category-selection" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '15px',
        marginBottom: '15px'
      }}>
        <button onClick={onPreviousCategory} className="btn-secondary">
          Previous
        </button>

        <div className="category-badge" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
          {currentCategory}
        </div>

        <button onClick={onNextCategory} className="btn-secondary">
          Next
        </button>
      </div>

      {/* Action buttons */}
      <div style={{
        display: 'flex',
        gap: '10px',
        justifyContent: 'center'
      }}>
        <button onClick={onAssignCategory} className="btn-primary">
          Assign Category
        </button>

        <button onClick={onSkip} className="btn-secondary">
          Skip
        </button>
      </div>
    </div>
  );
};

export default ExpenseSwipeAllocator;
