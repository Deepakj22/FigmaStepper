import React, { useState } from 'react';
import type { MultiStepFormData } from './components/type/types';
import { STEPS, initial_form_data } from './components/constant/constants';
import StepContent from './components/StepContent';
import StepperHeader from './components/StepHeader';
import StepNavigation from './components/StepperNavigation';

const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const App: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completed, setCompleted] = useState<{ [key: number]: boolean }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState<MultiStepFormData>(initial_form_data);

  const handleDataChange = (section: keyof MultiStepFormData, field: string, value: string | number | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        // @ts-ignore
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const API_ENDPOINT = "https://your-api-endpoint.com/api/formsubmit";

  const handleNext = async () => {
    setCompleted((prev) => ({ ...prev, [activeStep]: true }));

    // LAST STEP → SUBMIT
    if (activeStep === STEPS.length - 1) {
      const allCompleted: { [key: number]: boolean } = {};
      STEPS.forEach((_, idx) => (allCompleted[idx] = true));
      setCompleted(allCompleted);
      setIsSubmitting(true);

      const submissionData = { ...formData, submittedAt: new Date().toISOString() };
      console.log("Submitting data:", JSON.stringify(submissionData, null, 2));

      try {
        const response = await fetch(API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submissionData),
        });

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const result = await response.json();
        console.log("Server Response:", result);

        // 🟢 SUCCESS — Reset wizard
        setTimeout(() => {
          setIsSubmitting(false);
          setCompleted({});
          setActiveStep(0);
          setFormData(initial_form_data);
        }, 1500);

      } catch (error) {
        console.error("Error submitting form:", error);
        setIsSubmitting(false);
        setSubmitError("Something went wrong while submitting. Please try again.");
      }
    } 
    else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setActiveStep((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleStepClick = (step: number) => {
    if (completed[step] || step < activeStep) {
      setActiveStep(step);
    }
  };

  const allStepsCompleted = Object.keys(completed).length === STEPS.length;

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 sm:p-7 lg:p-9">
      <div className="w-full max-w-7xl mx-auto relative">

        <h1 className="text-4xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-slate-700 to-slate-900 dark:from-slate-200 dark:to-slate-400 text-center mb-2">
          Azure Network Setup Wizard
        </h1>

        <p className="text-center text-slate-500 dark:text-slate-400 mb-8 italic">
          - follow the steps to configure and deploy your new project.
        </p>

        <StepperHeader
          steps={STEPS}
          activeStep={activeStep}
          completed={completed}
          onStepClick={handleStepClick}
        />

        <div className="mt-10 p-6 md:p-8 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-2xl shadow-slate-400/20 dark:shadow-black/20 border border-slate-200 dark:border-slate-700 min-h-[350px]">
          <StepContent
            activeStep={activeStep}
            formData={formData}
            handleChange={handleDataChange}
          />
        </div>

        <div className="mt-8">
          <StepNavigation
            activeStep={activeStep}
            totalSteps={STEPS.length}
            isSubmitting={isSubmitting}
            allStepsCompleted={allStepsCompleted}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>

       {/* SUCCESS MESSAGE */}
{allStepsCompleted && !isSubmitting && activeStep !== 0 && !submitError && (
  <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center text-xl font-semibold text-emerald-600 dark:text-emerald-400">
    <CheckCircleIcon className="w-12 h-12 text-emerald-500 dark:text-emerald-400" />
    <p>All steps completed successfully!</p>
    <p className="text-sm font-normal text-slate-500 dark:text-slate-400">
      Your project setup has been submitted.
    </p>
  </div>
)}

{/* ERROR MESSAGE */}
{submitError && (
  <div className="mt-6 text-center text-red-600 dark:text-red-400 text-lg font-semibold">
    {submitError}
  </div>
)}


        <p className="text-center mt-6 text-slate-500 dark:text-slate-400 font-medium">
          Step {activeStep + 1} of {STEPS.length} :
          <span className="text-slate-800 dark:text-slate-100"> {STEPS[activeStep]}</span>
        </p>

      </div>
    </div>
  );
};

export default App;
