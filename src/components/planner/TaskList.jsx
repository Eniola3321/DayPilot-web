import React from 'react';
import TaskCard from './TaskCard';
import EmptyState from '../common/EmptyState';
import { CalendarCheck2 } from 'lucide-react';

export const TaskList = ({
  tasks,
  loading,
  onToggleComplete,
  onEdit,
  onDelete,
  onAddNew,
}) => {
  if (tasks.length === 0) {
    return (
      <EmptyState
        icon={CalendarCheck2}
        title="No tasks found"
        description="Stay organized and on schedule by creating your first task or adjusting your filters."
        actionLabel="Create Task"
        onAction={onAddNew}
      />
    );
  }

  return (
    <div className="space-y-2.5">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
