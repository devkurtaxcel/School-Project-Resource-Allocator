import { useState, useMemo } from 'react';

const useSwipeAllocator = (expenses, categories, updateExpense) => {
  // Filter expenses where category is null to get uncategorized list
  const uncategorizedExpenses = useMemo(() => {
    return expenses.filter(expense => expense.category === null);
  }, [expenses]);

  // Manage currentIndex state for current expense
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Manage categoryIndex state for current category
  const [categoryIndex, setCategoryIndex] = useState(0);

  // Get current expense and category
  const currentExpense = uncategorizedExpenses[currentIndex] || null;
  const currentCategory = categories[categoryIndex];

  // Implement nextCategory with wrap-around logic
  const nextCategory = () => {
    setCategoryIndex((prev) => (prev + 1) % categories.length);
  };

  // Implement previousCategory with wrap-around logic
  const previousCategory = () => {
    setCategoryIndex((prev) => (prev - 1 + categories.length) % categories.length);
  };

  // Implement assignCategory to update expense and move to next
  const assignCategory = () => {
    if (currentExpense) {
      updateExpense(currentExpense.id, { category: currentCategory });
      // Move to next expense and reset category index
      setCurrentIndex((prev) => prev + 1);
      setCategoryIndex(0);
    }
  };

  // Implement skipExpense to move to next without updating
  const skipExpense = () => {
    setCurrentIndex((prev) => prev + 1);
    setCategoryIndex(0);
  };

  // Check if all expenses are categorized
  const isComplete = currentIndex >= uncategorizedExpenses.length;

  // Return required values
  return {
    currentExpense,
    currentCategory,
    uncategorizedCount: uncategorizedExpenses.length,
    currentPosition: currentIndex + 1,
    isComplete,
    nextCategory,
    previousCategory,
    assignCategory,
    skipExpense
  };
};

export default useSwipeAllocator;
