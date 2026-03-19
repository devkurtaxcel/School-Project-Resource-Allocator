import { useMemo } from 'react';

/**
 * Custom hook for project risk assessment
 * Evaluates project risk based on deadline, task progress, and budget spending
 * 
 * @param {string} deadline - Project deadline in ISO 8601 format (YYYY-MM-DD)
 * @param {Array} tasks - Array of task objects with completed property
 * @param {number} budget - Total project budget
 * @param {number} totalSpent - Total amount spent so far
 * @returns {Object} Risk assessment object with level, message, daysRemaining, progressPercentage, timeElapsedPercentage, budgetSpentPercentage
 */
const useRiskAssessment = (deadline, tasks, budget, totalSpent) => {
  const risk = useMemo(() => {
    // Calculate days remaining from deadline
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const daysRemaining = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));

    // Calculate progress percentage from tasks
    const completedCount = tasks.filter(t => t.completed).length;
    const totalCount = tasks.length;
    const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    // Calculate time elapsed percentage
    // Assuming project started when deadline was set, we need to estimate project duration
    // For simplicity, we'll calculate based on a reasonable project duration
    // If deadline is in the past, time elapsed is > 100%
    const totalProjectDays = 30; // Assume 30-day project duration as baseline
    const daysPassed = totalProjectDays - daysRemaining;
    const timeElapsedPercentage = totalProjectDays > 0 ? (daysPassed / totalProjectDays) * 100 : 0;

    // Calculate budget spent percentage
    const budgetSpentPercentage = budget > 0 ? (totalSpent / budget) * 100 : 0;

    // Risk assessment logic based on requirements 7.4, 7.5, 7.6, 7.7
    let level = 'low';
    let message = 'On track';

    // Requirement 7.5: Behind Schedule
    if (timeElapsedPercentage > 75 && progressPercentage < 50) {
      level = 'high';
      message = 'Behind Schedule';
    }
    // Requirement 7.6: Over Budget Risk
    else if (budgetSpentPercentage - timeElapsedPercentage > 25) {
      level = 'high';
      message = 'Over Budget Risk';
    }
    // Requirement 7.4: On Track
    else if (timeElapsedPercentage < 50 && budgetSpentPercentage < 50) {
      level = 'low';
      message = 'On Track';
    }
    // Requirement 7.7: At Risk (default for other cases)
    else {
      level = 'medium';
      message = 'At Risk';
    }

    return {
      level,
      message,
      daysRemaining,
      progressPercentage,
      timeElapsedPercentage,
      budgetSpentPercentage
    };
  }, [deadline, tasks, budget, totalSpent]);

  return risk;
};

export default useRiskAssessment;
