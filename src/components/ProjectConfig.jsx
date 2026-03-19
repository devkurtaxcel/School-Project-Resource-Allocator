import { useState } from 'react';

const ProjectConfig = ({
  project,
  onUpdateTitle,
  onUpdateBudget,
  onUpdateDeadline,
  onAddMember,
  onRemoveMember
}) => {
  const [newMember, setNewMember] = useState('');
  const [budgetError, setBudgetError] = useState('');

  const handleTitleChange = (e) => {
    onUpdateTitle(e.target.value);
  };

  const handleBudgetChange = (e) => {
    const value = parseFloat(e.target.value);
    if (isNaN(value) || value < 0) {
      setBudgetError('Budget must be greater than or equal to 0');
    } else {
      setBudgetError('');
      onUpdateBudget(value);
    }
  };

  const handleDeadlineChange = (e) => {
    onUpdateDeadline(e.target.value);
  };

  const handleAddMember = () => {
    if (newMember.trim()) {
      onAddMember(newMember.trim());
      setNewMember('');
    }
  };

  const handleRemoveMember = (member) => {
    if (window.confirm(`Are you sure you want to remove ${member}?`)) {
      onRemoveMember(member);
    }
  };

  return (
    <div className="project-config">
      <h2>Project Configuration</h2>

      <div className="form-group">
        <label htmlFor="project-title">Project Title</label>
        <input
          id="project-title"
          type="text"
          value={project.title}
          onChange={handleTitleChange}
          placeholder="Enter project title"
        />
      </div>

      <div className="form-group">
        <label htmlFor="project-budget">Budget ($)</label>
        <input
          id="project-budget"
          type="number"
          value={project.budget}
          onChange={handleBudgetChange}
          placeholder="Enter budget"
          min="0"
          step="0.01"
          className={budgetError ? 'input-error' : ''}
        />
        {budgetError && <span className="error-message">{budgetError}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="project-deadline">Deadline</label>
        <input
          id="project-deadline"
          type="date"
          value={project.deadline}
          onChange={handleDeadlineChange}
        />
      </div>

      <div className="form-group">
        <label>Team Members</label>
        <div className="members-list">
          {project.members.length === 0 ? (
            <p className="empty-state">No team members added yet</p>
          ) : (
            <ul>
              {project.members.map((member) => (
                <li key={member}>
                  <span>{member}</span>
                  <button
                    onClick={() => handleRemoveMember(member)}
                    className="btn-danger btn-icon"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="add-member">
          <input
            type="text"
            value={newMember}
            onChange={(e) => setNewMember(e.target.value)}
            placeholder="Enter member name"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleAddMember();
              }
            }}
          />
          <button onClick={handleAddMember} className="btn-primary">
            Add Member
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectConfig;
