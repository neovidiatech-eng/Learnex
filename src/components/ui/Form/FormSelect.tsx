import React, { forwardRef } from 'react';

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: { label: string; value?: string }[];
}

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ options, className = '', ...props }, ref) => {
    return (
      <div className="relative">
        <select 
          ref={ref}
          className={`w-full border border-slate-200 rounded-xl p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all bg-white appearance-none ${className}`} 
          {...props}
        >
          {options.map((opt, i) => (
            <option key={i} value={opt.value ?? opt.label}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </div>
      </div>
    );
  }
);
