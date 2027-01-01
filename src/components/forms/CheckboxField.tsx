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

interface CheckboxFieldProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  description?: string;
  title?: string;
  labelTextColor?: string;
  info?: string;
}

const CheckboxField: React.FC<CheckboxFieldProps> = ({
  id, label, checked, onChange, disabled,
  className = "mb-4", description, title, labelTextColor, info
}) => {
  const labelColorClass = labelTextColor
    ? labelTextColor
    : "text-gray-800 dark:text-gray-200";

  return (
    <div className={`flex items-start ${className}`}>
        <div className="flex items-center h-5">
            <input
                id={id}
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                disabled={disabled}
                className={`h-4 w-4 rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed
                  text-emerald-600 border-gray-300 dark:border-white/20 focus:ring-emerald-500/30 bg-white dark:bg-white/5`}
                title={title}
                aria-describedby={description ? `${id}-description` : undefined}
            />
        </div>
        <div className="ml-3 text-sm">
            <label
              htmlFor={id}
              className={`text-xs font-black uppercase tracking-widest ${labelColorClass} ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} flex items-center`}
              title={title}
            >
                {label}
                {info && <InfoIcon tooltip={info} className="ml-1.5" />}
            </label>
            {description && <p id={`${id}-description`} className="text-gray-500 dark:text-gray-500 text-xs">{description}</p>}
        </div>
    </div>
  );
};

export default CheckboxField;
