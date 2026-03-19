import React from 'react';

const ProgressIndicator = ({ completedCount, totalCount, percentage }) => {
  if (totalCount === 0) {
    return (
      <div className="progress-indicator empty">
        <h2>Project Progress</h2>
        <p className="empty-state">No tasks created yet. Add tasks to track progress.</p>
      </div>
    );
  }

  const roundedPercentage = Math.round(percentage);

  return (
    <div className="progress-indicator">
      <h2>Project Progress</h2>
      <div className="progress-stats">
        <span className="tasks-count">
          {completedCount} / {totalCount} Tasks Completed
        </span>
        <span className="percentage-text">{roundedPercentage}%</span>
      </div>
      <div className="progress-bar-container">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${roundedPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressIndicator;
