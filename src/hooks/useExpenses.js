import { useState, useEffect } from 'react';

const STORAGE_KEY = 'school-project-expenses';

const useExpenses = () => {
  const [expenses, setExpenses] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading expenses from localStorage:', error);
      return [];
    }
  });

  // Save to localStorage whenever expenses change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving expenses to localStorage:', error);
    }
  }, [expenses]);

  const addExpense = (expense) => {
    // Validate required fields
    if (!expense.description || expense.description.trim() === '') {
      throw new Error('Description is required');
    }
    if (!expense.amount || expense.amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }
    if (!expense.paidBy || expense.paidBy.trim() === '') {
      throw new Error('PaidBy is required');
    }
    if (!expense.date || expense.date.trim() === '') {
      throw new Error('Date is required');
    }

    // Create new expense with unique ID
    const newExpense = {
      id: `expense-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      description: expense.description,
      amount: expense.amount,
      category: expense.category || null, // Category is optional, defaults to null
      paidBy: expense.paidBy,
      date: expense.date
    };

    setExpenses(prev => [...prev, newExpense]);
    return newExpense;
  };

  const updateExpense = (id, updates) => {
    setExpenses(prev =>
      prev.map(expense =>
        expense.id === id
          ? { ...expense, ...updates, id } // Preserve original id
          : expense
      )
    );
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  return {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense
  };
};

export default useExpenses;
