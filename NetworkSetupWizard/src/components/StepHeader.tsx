import React from 'react';

interface StepperHeaderProps {
  steps: string[];
  activeStep: number;
  completed: { [key: number]: boolean };
  onStepClick: (step: number) => void;
}

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);


const StepperHeader: React.FC<StepperHeaderProps> = ({ steps, activeStep, completed, onStepClick }) => {
  return (
    <div className="w-full">
      <div className="flex items-start justify-between relative">
        {steps.map((label, index) => {
          const isCompletedStep = !!completed[index];
          // A step is visually complete in the bar if it's explicitly completed or if the active step is past it.
          const isBarComplete = isCompletedStep || activeStep > index;
          const isActive = activeStep === index;
          const isClickable = isCompletedStep || index < activeStep;

          const getStepClass = () => {
            if (isActive) return 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/30';
            if (isBarComplete) return 'bg-emerald-500 border-emerald-500 text-white';
            return 'bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400';
          };
          
          const getConnectorClass = () => {
            // Connector after current step is colored if the current step is complete for the bar.
            if (isBarComplete) return 'border-emerald-500';
            return 'border-slate-200 dark:border-slate-700';
          };
          
          return (
            <React.Fragment key={label}>
              <div className="flex flex-col items-center text-center w-20 shrink-0">
                  <button
                    onClick={() => isClickable ? onStepClick(index) : undefined}
                    disabled={!isClickable && !isActive}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold border-2 transition-all duration-300 transform ${getStepClass()} ${isClickable ? 'cursor-pointer hover:scale-110' : 'cursor-default'}`}
                  >
                    {isCompletedStep && !isActive ? <CheckIcon className="w-6 h-6" /> : index + 1}
                  </button>
                  <p className={`mt-2 text-xs sm:text-sm font-semibold transition-colors duration-300 w-full truncate ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'}`}>
                    {label}
                  </p>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-auto border-t-2 mt-5 transition-colors duration-500 ${getConnectorClass()}`}></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default StepperHeader;