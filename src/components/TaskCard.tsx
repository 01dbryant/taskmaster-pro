import React from 'react';
import { Task, TaskStatus, Priority } from '../types';
import '../styles/TaskCard.css';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusChange }) => {
  const getPriorityColor = (priority: Priority): string => {
    const colors: Record<Priority, string> = {
      low: '#10b981',
      medium: '#f59e0b',
      high: '#ef4444',
      urgent: '#7c3aed',
    };
    return colors[priority];
  };

  const getStatusBadge = (status: TaskStatus): string => {
    const badges: Record<TaskStatus, string> = {
      'todo': 'todo-badge',
      'in-progress': 'in-progress-badge',
      'completed': 'completed-badge',
      'archived': 'archived-badge',
    };
    return badges[status];
  };

  return (
    <div className="task-card">
      <div className="task-card-header">
        <div>
          <h3 className="task-title">{task.title}</h3>
          <p className="task-description">{task.description}</p>
        </div>
        <div
          className="task-priority"
          style={{ backgroundColor: getPriorityColor(task.priority) }}
          title={task.priority}
        >
          {task.priority.charAt(0).toUpperCase()}
        </div>
      </div>

      <div className="task-meta">
        {task.dueDate && (
          <span className="due-date">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
        {task.tags && task.tags.length > 0 && (
          <div className="tags">
            {task.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="task-footer">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
          className={`status-select ${getStatusBadge(task.status)}`}
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="archived">Archived</option>
        </select>

        <div className="task-actions">
          <button onClick={() => onEdit(task)} className="btn-edit">
            Edit
          </button>
          <button onClick={() => onDelete(task.id)} className="btn-delete">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
