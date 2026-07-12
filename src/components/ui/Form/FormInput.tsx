import React, { forwardRef } from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ className = '', containerClassName = '', ...props }, ref) => {
    return (
      <div className={`relative ${containerClassName}`}>
        <input 
          ref={ref}
          className={`w-full border border-slate-200 rounded-xl p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all bg-white ${className}`} 
          {...props}
        />
      </div>
    );
  }
);
