import React, { forwardRef } from 'react';

export const FormTextarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className = '', ...props }, ref) => {
    return (
      <textarea 
        ref={ref}
        className={`w-full border border-slate-200 rounded-xl p-3 text-[13px] text-slate-800 font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all bg-white resize-none shadow-sm ${className}`} 
        {...props}
      />
    );
  }
);
