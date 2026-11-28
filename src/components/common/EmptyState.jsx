import React from 'react';
import Button from './Button';

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  actionIcon,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 sm:p-12 border border-dashed border-[#E5E7EB] rounded-xl bg-white ${className}`}>
      {Icon && (
        <div className="w-12 h-12 mb-4 rounded-full bg-[#F7F7F8] flex items-center justify-center text-[#737373]">
          <Icon className="w-6 h-6 stroke-[1.5]" />
        </div>
      )}
      <h3 className="text-sm font-semibold text-[#202123] mb-1">{title}</h3>
      {description && (
        <p className="text-xs text-[#737373] max-w-sm mb-5 leading-relaxed">{description}</p>
      )}
      {actionLabel && onAction && (
        <Button onClick={onAction} size="sm" icon={actionIcon}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
