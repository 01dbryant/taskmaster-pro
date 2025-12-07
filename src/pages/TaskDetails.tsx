import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTaskContext } from '../contexts';
import { TaskStatus } from '../types';
import '../styles/TaskDetails.css';

const TaskDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getTaskById, deleteTask, updateTask } = useTaskContext();

  const task = id ? getTaskById(id) : undefined;

  if (!task) {
    return (
      <div className="task-details-page">
        <div className="task-details-container">
          <p>Task not found</p>
          <button onClick={() => navigate('/')}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  const handleDelete = async (): Promise<void> => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(task.id);
        navigate('/');
      } catch (error) {
        console.error('Failed to delete task:', error);
      }
    }
  };

  const handleStatusChange = async (status: TaskStatus): Promise<void> => {
    try {
      await updateTask(task.id, { status } as any);
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  return (
    <div className="task-details-page">
      <div className="task-details-container">
        <div className="task-details-header">
          <button onClick={() => navigate('/')} className="btn-back">
            ← Back
          </button>
          <h1>{task.title}</h1>
          <div className="task-actions">
            <button
              onClick={() => navigate(`/tasks/${task.id}/edit`, { state: { task } })}
              className="btn-edit"
            >
              Edit
            </button>
            <button onClick={handleDelete} className="btn-delete">
              Delete
            </button>
          </div>
        </div>

        <div className="task-details-content">
          <div className="detail-section">
            <h3>Description</h3>
            <p>{task.description}</p>
          </div>

          <div className="detail-grid">
            <div className="detail-item">
              <label>Status</label>
              <select value={task.status} onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="detail-item">
              <label>Priority</label>
              <span className="priority-badge">{task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
            </div>

            {task.dueDate && (
              <div className="detail-item">
                <label>Due Date</label>
                <span>{new Date(task.dueDate).toLocaleDateString()}</span>
              </div>
            )}

            <div className="detail-item">
              <label>Created</label>
              <span>{new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          {task.tags && task.tags.length > 0 && (
            <div className="detail-section">
              <h3>Tags</h3>
              <div className="tags">
                {task.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
