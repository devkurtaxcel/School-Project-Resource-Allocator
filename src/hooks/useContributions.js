import { useMemo } from 'react';

const useContributions = (members, expenses) => {
  const contributions = useMemo(() => {
    // Calculate total paid by each member
    const totals = {};
    members.forEach(member => {
      totals[member] = 0;
    });
    
    expenses.forEach(expense => {
      if (totals[expense.paidBy] !== undefined) {
        totals[expense.paidBy] += expense.amount;
      }
    });

    // Calculate average contribution per member
    const totalSpent = Object.values(totals).reduce((sum, val) => sum + val, 0);
    const average = members.length > 0 ? totalSpent / members.length : 0;

    // Calculate difference from average for each member
    const analysis = members.map(member => {
      const paid = totals[member];
      const difference = paid - average;
      
      // Determine status based on difference
      let status;
      if (difference > 0) {
        status = 'over';
      } else if (difference < 0) {
        status = 'under';
      } else {
        status = 'equal';
      }

      return {
        member,
        paid,
        difference,
        status
      };
    });

    return { analysis, average };
  }, [members, expenses]);

  return contributions;
};

export default useContributions;
