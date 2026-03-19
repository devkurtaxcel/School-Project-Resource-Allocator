import { useState, useEffect } from 'react';

const ExpenseForm = ({ members, categories, onSubmit, initialValues = null }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [date, setDate] = useState('');
  const [errors, setErrors] = useState({});

  // Populate form with initial values when editing
  useEffect(() => {
    if (initialValues) {
      setDescription(initialValues.description || '');
      setAmount(initialValues.amount?.toString() || '');
      setCategory(initialValues.category || '');
      setPaidBy(initialValues.paidBy || '');
      setDate(initialValues.date || '');
    }
  }, [initialValues]);

  const validateForm = () => {
    const newErrors = {};

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    }

    const amountNum = parseFloat(amount);
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }

    if (!paidBy) {
      newErrors.paidBy = 'Please select who paid';
    }

    if (!date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const expense = {
      description: description.trim(),
      amount: parseFloat(amount),
      category: category || null,
      paidBy,
      date
    };

    onSubmit(expense);

    // Reset form after submission (only if not editing)
    if (!initialValues) {
      setDescription('');
      setAmount('');
      setCategory('');
      setPaidBy('');
      setDate('');
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <div className="form-group">
        <label htmlFor="description">
          Description <span className="text-secondary">*</span>
        </label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter expense description"
          className={errors.description ? 'input-error' : ''}
        />
        {errors.description && (
          <span className="error-message">{errors.description}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="amount">
          Amount <span className="text-secondary">*</span>
        </label>
        <input
          id="amount"
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          className={errors.amount ? 'input-error' : ''}
        />
        {errors.amount && (
          <span className="error-message">{errors.amount}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="category">
          Category (optional)
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">-- Select Category --</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="paidBy">
          Paid By <span className="text-secondary">*</span>
        </label>
        <select
          id="paidBy"
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value)}
          className={errors.paidBy ? 'input-error' : ''}
        >
          <option value="">-- Select Member --</option>
          {members.map((member) => (
            <option key={member} value={member}>
              {member}
            </option>
          ))}
        </select>
        {errors.paidBy && (
          <span className="error-message">{errors.paidBy}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="date">
          Date <span className="text-secondary">*</span>
        </label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={errors.date ? 'input-error' : ''}
        />
        {errors.date && (
          <span className="error-message">{errors.date}</span>
        )}
      </div>

      <button
        type="submit"
        className="btn-primary submit-btn"
      >
        {initialValues ? 'Update Expense' : 'Add Expense'}
      </button>
    </form>
  );
};

export default ExpenseForm;
