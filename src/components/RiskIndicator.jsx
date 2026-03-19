import React from 'react';

const RiskIndicator = ({ risk }) => {
  if (!risk) return null;

  const { level, message, daysRemaining } = risk;

  let riskColorClass = 'risk-low';
  if (level === 'high') riskColorClass = 'risk-high';
  if (level === 'medium') riskColorClass = 'risk-medium';

  return (
    <div className={`risk-indicator ${riskColorClass}`}>
      <h2>Project Risk Assessment</h2>
      <div className="risk-details">
        <div className="risk-level-display">
          <span className="risk-label">Risk Level:</span>
          <span className="risk-value">{level.toUpperCase()}</span>
        </div>
        <p className="risk-message">{message}</p>
        <p className="days-remaining">
          {daysRemaining >= 0
            ? `${daysRemaining} days remaining`
            : `${Math.abs(daysRemaining)} days overdue`}
        </p>
      </div>
    </div>
  );
};

export default RiskIndicator;
