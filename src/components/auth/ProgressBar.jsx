import React from 'react';
import { Check } from 'lucide-react';

const ProgressBar = ({ steps, currentStep, progress }) => {
  return (
    <div className="mb-8">
      {/* Percentage display */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Registration Progress</h2>
        <span className="text-sm font-medium text-primary-600">{Math.round(progress)}%</span>
      </div>

      {/* Animated bar */}
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary-500 to-primary-700 rounded-full transition-all duration-500 ease-in-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step indicators */}
      <div className="hidden sm:flex justify-between mt-4">
        {steps.map((label, index) => (
          <div key={label} className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-colors ${
                index < currentStep
                  ? 'bg-primary-600 border-primary-600 text-white'
                  : index === currentStep
                  ? 'border-primary-600 text-primary-600'
                  : 'border-gray-300 text-gray-400'
              }`}
            >
              {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
            </div>
            <span className="text-xs mt-1 text-gray-600 hidden md:block">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;