import React from 'react';
import { AlertCircle } from 'lucide-react';

export const ErrorMessage = ({ message, onRetry, className = '' }) => {
  if (!message) return null;

  return (
    <div className={`p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-start justify-between gap-3 ${className}`}>
      <div className="flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
        <span className="leading-relaxed">{message}</span>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="font-medium text-red-700 underline hover:text-red-900 shrink-0 cursor-pointer"
        >
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
