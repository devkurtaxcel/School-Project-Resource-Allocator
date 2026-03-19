const ExpenseList = ({ expenses, onEdit, onDelete }) => {
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      onDelete(id);
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <p>No expenses recorded yet. Add your first expense to get started!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Paid By</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{expense.description}</td>
              <td>${expense.amount.toFixed(2)}</td>
              <td>{expense.category || 'Uncategorized'}</td>
              <td>{expense.paidBy}</td>
              <td>{new Date(expense.date).toLocaleDateString()}</td>
              <td>
                <button
                  onClick={() => onEdit(expense.id)}
                  className="btn-secondary btn-icon"
                  aria-label={`Edit ${expense.description}`}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(expense.id)}
                  className="btn-danger btn-icon"
                  aria-label={`Delete ${expense.description}`}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseList;
