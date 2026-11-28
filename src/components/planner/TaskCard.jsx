import React from 'react';
import { Check, Clock, Calendar, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';

const priorityBadges = {
  high: 'bg-red-50 text-red-700 border-red-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  low: 'bg-blue-50 text-blue-700 border-blue-200',
};

const categoryBadges = {
  personal: 'bg-gray-100 text-gray-700',
  study: 'bg-emerald-50 text-emerald-700',
  business: 'bg-indigo-50 text-indigo-700',
};

export const TaskCard = ({ task, onToggleComplete, onEdit, onDelete }) => {
  return (
    <div
      className={`p-4 rounded-xl border transition-all bg-white shadow-2xs hover:shadow-xs flex items-start gap-3.5 group ${
        task.completed ? 'border-[#E5E7EB] opacity-60 bg-[#F7F7F8]/40' : 'border-[#E5E7EB]'
      }`}
    >
      {/* Checkbox toggle */}
      <button
        type="button"
        onClick={() => onToggleComplete(task)}
        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 mt-0.5 cursor-pointer ${
          task.completed
            ? 'bg-[#16A36A] border-[#16A36A] text-white'
            : 'border-[#D1D5DB] hover:border-[#16A36A] bg-white'
        }`}
        title={task.completed ? 'Mark pending' : 'Mark completed'}
        aria-label={task.completed ? 'Mark pending' : 'Mark completed'}
      >
        {task.completed && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
      </button>

      {/* Task Content */}
      <div className="flex-1 min-w-0">
        <h4
          className={`text-sm font-medium text-[#202123] leading-snug break-words ${
            task.completed ? 'line-through text-[#737373]' : ''
          }`}
        >
          {task.title}
        </h4>

        {task.description && (
          <p className="text-xs text-[#737373] mt-1 line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2 mt-2.5">
          {/* Priority */}
          <span
            className={`text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded border ${
              priorityBadges[task.priority] || priorityBadges.medium
            }`}
          >
            {task.priority || 'medium'}
          </span>

          {/* Category */}
          <span
            className={`text-[10px] capitalize font-medium px-2 py-0.5 rounded ${
              categoryBadges[task.category] || categoryBadges.personal
            }`}
          >
            {task.category || 'personal'}
          </span>

          {/* Due date */}
          {task.dueDate && (
            <span className="flex items-center gap-1 text-[11px] text-[#737373]">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(task.dueDate)}</span>
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1 shrink-0 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(task)}
          className="p-1.5 rounded-lg text-[#737373] hover:text-[#202123] hover:bg-[#F0F0F0] transition-colors"
          title="Edit task"
          aria-label="Edit task"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="p-1.5 rounded-lg text-[#737373] hover:text-red-600 hover:bg-red-50 transition-colors"
          title="Delete task"
          aria-label="Delete task"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
