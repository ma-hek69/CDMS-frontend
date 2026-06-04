// components/ui/StepNavigation.jsx
import React from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

const StepNavigation = ({ 
  currentStep, 
  totalSteps, 
  onPrevious, 
  onNext, 
  onSubmit, 
  isLastStep, 
  isLoading, 
  isSaving 
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mt-6 pt-4 border-t border-gray-200 gap-3">
      <button
        type="button"
        onClick={onPrevious}
        disabled={currentStep === 0}
        className={`flex items-center px-3 py-1.5 text-sm rounded-md font-medium transition-all duration-200 ${
          currentStep === 0
            ? 'text-gray-400 cursor-not-allowed'
            : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
        }`}
      >
        <ChevronLeft size={16} className="mr-1" />
        Previous
      </button>
      
      <div className="text-xs text-gray-500 order-first sm:order-none">
        Step {currentStep + 1} of {totalSteps}
        {isSaving && (
          <span className="ml-2 text-[#022B69]">Saving...</span>
        )}
      </div>
      
      {isLastStep ? (
        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading}
          className="flex items-center px-4 py-1.5 text-sm bg-green-500 text-white rounded-md font-medium hover:bg-green-600 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-1"></div>
          ) : (
            <Check size={16} className="mr-1" />
          )}
          {isLoading ? 'Submitting...' : 'Submit'}
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          disabled={isSaving}
          className="flex items-center px-3 py-1.5 text-sm bg-[#022B69] text-white rounded-md font-medium hover:bg-[#022B69] transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Next'}
          <ChevronRight size={16} className="ml-1" />
        </button>
      )}
    </div>
  );
};

export default StepNavigation;