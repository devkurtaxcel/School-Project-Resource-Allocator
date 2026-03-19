import { useState } from 'react';

const TaskList = ({ tasks, onToggle, onDelete, onAdd }) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [error, setError] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    setError('');

    // Validate task title (non-empty)
    if (!newTaskTitle.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      onAdd(newTaskTitle);
      setNewTaskTitle('');
    } catch (err) {
      setError(err.message || 'Failed to add task');
    }
  };

  const handleDelete = (id) => {
    // Confirmation dialog before deletion
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(id);
    }
  };

  return (
    <div className="task-list">
      <h2>Tasks</h2>

      {/* Add new task form */}
      <form onSubmit={handleAddTask} className="task-form form-row">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Enter task title"
          className="task-input"
          style={{ flex: 1 }}
        />
        <button type="submit" className="btn-primary" style={{ width: 'auto' }}>
          Add Task
        </button>
      </form>

      {/* Validation error display */}
      {error && <div className="error-message">{error}</div>}

      {/* Empty state message */}
      {tasks.length === 0 ? (
        <p className="empty-state">No tasks yet. Add your first task above!</p>
      ) : (
        <ul className="tasks">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <label className="task-label">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggle(task.id)}
                  className="task-checkbox"
                />
                <span className={task.completed ? 'task-title completed' : 'task-title'}>
                  {task.title}
                </span>
              </label>
              <button
                onClick={() => handleDelete(task.id)}
                className="btn-danger btn-icon"
                aria-label="Delete task"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
