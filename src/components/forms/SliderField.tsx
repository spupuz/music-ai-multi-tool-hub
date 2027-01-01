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

interface SliderFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  className?: string;
  info?: string;
}

const SliderField: React.FC<SliderFieldProps> = ({
  id, label, value, onChange, min = 0, max = 200, step = 1, unit = "%",
  disabled, className = "mb-4", info
}) => {
  return (
    <div className={className}>
      <label htmlFor={id} className={`block text-xs font-black uppercase tracking-widest mb-1 text-gray-500 flex items-center`}>
        {label}: <span className={'text-emerald-500 font-black'}>{value}{unit}</span>
        {info && <InfoIcon tooltip={info} className="ml-1.5" />}
      </label>
      <input
        type="range"
        id={id}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className={`w-full h-1.5 rounded-lg appearance-none cursor-pointer focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed
          bg-white dark:bg-white/10 accent-emerald-500 focus:ring-4 focus:ring-emerald-500/10`}
      />
    </div>
  );
};

export default SliderField;
