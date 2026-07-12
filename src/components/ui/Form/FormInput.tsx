import React from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
}

export function FormInput({ className = '', containerClassName = '', ...props }: FormInputProps) {
  return (
    <div className={`relative ${containerClassName}`}>
      <input 
        className={`w-full border border-slate-200 rounded-xl p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all bg-white ${className}`} 
        {...props}
      />
    </div>
  );
}
