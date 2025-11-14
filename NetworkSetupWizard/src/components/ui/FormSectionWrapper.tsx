import React from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;// 👈 accept external styling
}

const FormSectionWrapper: React.FC<Props> = ({ children, className }) => {
    const baseClasses = 'grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4';
  return (
    <div className={`${baseClasses} ${className ?? ''}`}>
      {children}
    </div>
  );
};

export default FormSectionWrapper;
