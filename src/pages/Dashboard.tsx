import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext } from '../contexts';
import { TaskList } from '../components';
import { Task, TaskStatus } from '../types';
import '../styles/Dashboard.css';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { tasks, isLoading, error, deleteTask, updateTask } = useTaskContext();
  const [filter, setFilter] = React.useState<TaskStatus | 'all'>('all');

  const filteredTasks = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);



  const handleEditTask = useCallback(
    (task: Task): void => {
      navigate(`/tasks/${task.id}/edit`, { state: { task } });
    },
    [navigate]
  );

  const handleDeleteTask = useCallback(
    async (taskId: string): Promise<void> => {
      if (window.confirm('Are you sure you want to delete this task?')) {
        try {
          await deleteTask(taskId);
        } catch (err) {
          console.error('Failed to delete task:', err);
        }
      }
    },
    [deleteTask]
  );

  const handleStatusChange = useCallback(
    async (taskId: string, status: TaskStatus): Promise<void> => {
      try {
        await updateTask(taskId, { status } as any);
      } catch (err) {
        console.error('Failed to update task status:', err);
      }
    },
    [updateTask]
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Task Dashboard</h2>
        <button onClick={() => navigate('/tasks/create')} className="btn-create">
          + New Task
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({tasks.length})
        </button>
        <button
          className={`filter-tab ${filter === 'todo' ? 'active' : ''}`}
          onClick={() => setFilter('todo')}
        >
          To Do ({tasks.filter((t) => t.status === 'todo').length})
        </button>
        <button
          className={`filter-tab ${filter === 'in-progress' ? 'active' : ''}`}
          onClick={() => setFilter('in-progress')}
        >
          In Progress ({tasks.filter((t) => t.status === 'in-progress').length})
        </button>
        <button
          className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed ({tasks.filter((t) => t.status === 'completed').length})
        </button>
      </div>

      <TaskList
        tasks={filteredTasks}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
        onStatusChange={handleStatusChange}
        isLoading={isLoading}
        emptyMessage={`No tasks found in "${filter}" status`}
      />
    </div>
  );
};

export default Dashboard;
