import React from 'react';

export const Input = ({
  label,
  error,
  helperText,
  id,
  type = 'text',
  className = '',
  required = false,
  ...props
}) => {
  const inputId = id || props.name || Math.random().toString(36).substring(7);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold uppercase tracking-wider text-[#737373]"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        required={required}
        className={`w-full px-3 py-2 text-sm bg-white border rounded-lg text-[#202123] placeholder-[#737373]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#202123]/20 focus:border-[#202123] ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-[#E5E7EB]'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
      {helperText && !error && <p className="text-xs text-[#737373]">{helperText}</p>}
    </div>
  );
};

export const Textarea = ({
  label,
  error,
  helperText,
  id,
  rows = 3,
  className = '',
  required = false,
  ...props
}) => {
  const textareaId = id || props.name || Math.random().toString(36).substring(7);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-xs font-semibold uppercase tracking-wider text-[#737373]"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        required={required}
        className={`w-full px-3 py-2 text-sm bg-white border rounded-lg text-[#202123] placeholder-[#737373]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#202123]/20 focus:border-[#202123] resize-y ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-[#E5E7EB]'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
      {helperText && !error && <p className="text-xs text-[#737373]">{helperText}</p>}
    </div>
  );
};

export const Select = ({
  label,
  error,
  options = [],
  id,
  className = '',
  required = false,
  ...props
}) => {
  const selectId = id || props.name || Math.random().toString(36).substring(7);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-xs font-semibold uppercase tracking-wider text-[#737373]"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <select
        id={selectId}
        required={required}
        className={`w-full px-3 py-2 text-sm bg-white border rounded-lg text-[#202123] transition-colors focus:outline-none focus:ring-2 focus:ring-[#202123]/20 focus:border-[#202123] ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-[#E5E7EB]'
        } ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
    </div>
  );
};

export default Input;
