import React from 'react';
import { Bell, Check, Clock, Edit2, Trash2, AlertCircle } from 'lucide-react';
import { formatDate, formatRelativeTime } from '../../utils/formatDate';
import EmptyState from '../common/EmptyState';

export const ReminderList = ({
  reminders,
  onToggleComplete,
  onEdit,
  onDelete,
  onAddNew,
}) => {
  if (reminders.length === 0) {
    return (
      <EmptyState
        icon={Bell}
        title="No reminders scheduled"
        description="Never forget meetings, assignment deadlines, or habits. Schedule your first reminder now."
        actionLabel="Set Reminder"
        onAction={onAddNew}
      />
    );
  }

  const now = new Date();

  return (
    <div className="space-y-2.5">
      {reminders.map((rem) => {
        const isPast = new Date(rem.remindAt) < now;
        const isOverdue = isPast && !rem.completed;

        return (
          <div
            key={rem._id}
            className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-3 group bg-white shadow-2xs hover:shadow-xs ${
              rem.completed
                ? 'opacity-60 bg-[#F7F7F8]/40 border-[#E5E7EB]'
                : isOverdue
                ? 'border-red-200 bg-red-50/20'
                : 'border-[#E5E7EB]'
            }`}
          >
            {/* Toggle Checkbox */}
            <button
              type="button"
              onClick={() => onToggleComplete(rem)}
              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 mt-0.5 cursor-pointer ${
                rem.completed
                  ? 'bg-[#16A36A] border-[#16A36A] text-white'
                  : 'border-[#D1D5DB] hover:border-[#16A36A] bg-white'
              }`}
              title={rem.completed ? 'Mark pending' : 'Mark completed'}
              aria-label={rem.completed ? 'Mark pending' : 'Mark completed'}
            >
              {rem.completed && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
            </button>

            {/* Reminder Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4
                  className={`text-sm font-medium text-[#202123] leading-snug break-words ${
                    rem.completed ? 'line-through text-[#737373]' : ''
                  }`}
                >
                  {rem.title}
                </h4>
                {isOverdue && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-red-100 text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Overdue
                  </span>
                )}
              </div>

              {rem.description && (
                <p className="text-xs text-[#737373] mt-1 leading-relaxed line-clamp-2">
                  {rem.description}
                </p>
              )}

              <div className="flex items-center gap-3 mt-2 text-[11px] text-[#737373]">
                <span className="flex items-center gap-1 font-medium">
                  <Clock className="w-3 h-3 text-[#16A36A]" />
                  <span>
                    {formatDate(rem.remindAt, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </span>
                <span>•</span>
                <span className={isOverdue ? 'text-red-600 font-semibold' : 'text-[#16A36A]'}>
                  {formatRelativeTime(rem.remindAt)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 shrink-0 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onEdit(rem)}
                className="p-1.5 rounded-lg text-[#737373] hover:text-[#202123] hover:bg-[#F0F0F0] transition-colors"
                title="Edit reminder"
                aria-label="Edit reminder"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onDelete(rem._id)}
                className="p-1.5 rounded-lg text-[#737373] hover:text-red-600 hover:bg-red-50 transition-colors"
                title="Delete reminder"
                aria-label="Delete reminder"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReminderList;
