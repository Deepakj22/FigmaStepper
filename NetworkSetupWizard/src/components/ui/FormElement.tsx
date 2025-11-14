import React from 'react';

interface FormFieldProps {
    label: string;
    id: string;
    children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({ label, id, children }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            {label}
        </label>
        {children}
    </div>
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input: React.FC<InputProps> = (props) => (
    <input
        {...props}
        className="block w-full px-4 py-2 bg-white/80 dark:bg-slate-700/80 border border-slate-300 dark:border-slate-600
         rounded-lg shadow-sm placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 
         focus:border-indigo-500 sm:text-sm transition text-slate-900 dark:text-slate-50 disabled:bg-slate-100 dark:disabled:bg-slate-800"
    />
);

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export const Select: React.FC<SelectProps> = ({ children, ...props }) => (
    <select
        {...props}
        className="block w-full px-4 py-2 bg-white/80 dark:bg-slate-700/80 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition text-slate-900 dark:text-slate-50"
    >
        {children}
    </select>
);