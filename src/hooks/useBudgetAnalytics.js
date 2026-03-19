import { useMemo } from 'react';

/**
 * Custom hook for budget analytics calculations
 * Computes total spent, remaining budget, and over-budget status
 * 
 * @param {number} budget - Total project budget
 * @param {Array} expenses - Array of expense objects with amount property
 * @returns {Object} Analytics object with totalSpent, remaining, isOverBudget
 */
const useBudgetAnalytics = (budget, expenses) => {
  // Calculate total spent from all expenses
  const totalSpent = useMemo(() => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [expenses]);

  // Calculate remaining budget
  const remaining = useMemo(() => {
    return budget - totalSpent;
  }, [budget, totalSpent]);

  // Determine if over budget
  const isOverBudget = remaining < 0;

  return {
    totalSpent,
    remaining,
    isOverBudget
  };
};

export default useBudgetAnalytics;
