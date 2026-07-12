import React from 'react';

interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  icon?: React.ReactNode;
  text: string;
}

export function FormLabel({ icon, text, className = '', ...props }: FormLabelProps) {
  return (
    <label className={`flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 ${className}`} {...props}>
      {icon} 
      {text}
    </label>
  );
}
