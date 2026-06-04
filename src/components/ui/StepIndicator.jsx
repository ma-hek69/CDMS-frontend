import React from 'react';
import { Check } from 'lucide-react';

const StepIndicator = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-between mb-6 px-2">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        
        return (
          <div key={step.id} className="flex items-center">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200 ${
              isCompleted 
                ? 'bg-[#022B69] border-[#022B69] text-white' 
                : isCurrent 
                ? 'bg-[#022B69] border-[#022B69] text-white' 
                : 'bg-white border-gray-300 text-gray-500'
            }`}>
              {isCompleted ? (
                <Check size={16} />
              ) : (
                <step.icon size={16} />
              )}
            </div>
            <span className={`ml-2 text-xs font-medium ${
              isCurrent ? 'text-[#022B69]' : isCompleted ? 'text-[#022B69]' : 'text-gray-500'
            } hidden sm:inline`}>
              {step.title}
            </span>
            {index < steps.length - 1 && (
              <div className={`w-8 sm:w-16 h-0.5 mx-2 sm:mx-4 transition-all duration-200 ${
                isCompleted ? 'bg-[#022B69]' : 'bg-gray-300'
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;