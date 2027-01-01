import React from 'react';

const InfoIcon: React.FC<{tooltip: string, className?: string}> = ({tooltip, className=""}) => {
    return (
        <div
            className={`inline-block relative group ${className} outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-full`}
            tabIndex={0}
            role="button"
            aria-label="Information"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-400 cursor-help hover:text-emerald-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-60 p-2 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-300 z-50 pointer-events-none text-left bg-slate-900/90 text-white border border-white/10 backdrop-blur-md">
                {tooltip}
            </div>
        </div>
    );
};

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  disabled?: boolean;
  className?: string;
  labelTextColor?: string;
  info?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({
  id, label, value, onChange, options, disabled, className = "mb-4", labelTextColor, info
}) => {
  const labelColorClass = labelTextColor
    ? labelTextColor
    : "text-gray-900 dark:text-gray-300";

  return (
    <div className={className}>
      <label htmlFor={id} className={`block text-xs font-black uppercase tracking-widest ${labelColorClass} mb-2 flex items-center`}>
        {label}
        {info && <InfoIcon tooltip={info} className="ml-1.5" />}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`mt-1 block w-full px-4 py-3 rounded-xl transition-all duration-300 outline-none sm:text-sm text-gray-900 dark:text-white disabled:opacity-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100 dark:disabled:bg-gray-900
          bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10`}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;
