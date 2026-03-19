const ContributionChart = ({ contributions }) => {
  const { analysis, average } = contributions;

  // Empty state when no expenses
  if (!analysis || analysis.length === 0 || average === 0) {
    return (
      <div className="contribution-chart">
        <h2>Team Contributions</h2>
        <p className="empty-state">No contributions recorded yet. Add expenses to see contribution balance.</p>
      </div>
    );
  }

  return (
    <div className="contribution-chart">
      <h2>Team Contributions</h2>
      
      <div className="average-contribution">
        <p>Average contribution per member: <strong>${average.toFixed(2)}</strong></p>
      </div>

      <div className="contributions-list">
        {analysis.map((item) => (
          <div key={item.member} className="contribution-item">
            <div className="member-info">
              <span className="member-name">{item.member}</span>
              <span className="member-paid">${item.paid.toFixed(2)}</span>
            </div>
            
            <div className="contribution-balance">
              {item.status === 'equal' ? (
                <span className="balance-equal">
                  Equal to average
                </span>
              ) : item.status === 'over' ? (
                <span className="balance-over">
                  ${Math.abs(item.difference).toFixed(2)} above average
                </span>
              ) : (
                <span className="balance-under">
                  ${Math.abs(item.difference).toFixed(2)} below average
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContributionChart;
