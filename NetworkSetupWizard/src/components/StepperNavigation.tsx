import React from 'react';

interface StepNavigationProps {
  activeStep: number;
  totalSteps: number;
  isSubmitting: boolean;
  allStepsCompleted: boolean;
  onPrev: () => void;
  onNext: () => void;
}

const ArrowRightIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
);


const StepNavigation: React.FC<StepNavigationProps> = ({ activeStep, totalSteps, isSubmitting, allStepsCompleted, onPrev, onNext }) => {
  const isLastStep = activeStep === totalSteps - 1;

  if (allStepsCompleted) {
    return null; // Hide navigation when all steps are done and success message is shown
  }

  return (
    <div className="flex justify-center items-center p-4 space-x-4 mt-6">
      <button
        onClick={onPrev}
        disabled={activeStep === 0 || isSubmitting}
        className="px-6 py-2.5 text-base font-semibold text-slate-700 bg-white border-2 border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600 dark:hover:bg-slate-600"
      >
        Back
      </button>
      <button
        onClick={onNext}
        disabled={isSubmitting}
        className="px-6 py-2.5 text-base font-semibold text-white bg-gradient-to-br from-indigo-600 to-indigo-700 border border-transparent rounded-lg shadow-lg shadow-indigo-500/30 hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-wait transition-all flex items-center gap-2 transform hover:scale-105"
      >
        {isSubmitting && (
           <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {isSubmitting ? 'Submitting...' : isLastStep ? 'Submit Project' : 'Next Step'}
        {!isSubmitting && !isLastStep && <ArrowRightIcon className="w-5 h-5" />}
      </button>
    </div>
  );
};

export default StepNavigation;