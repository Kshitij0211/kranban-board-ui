import React from 'react';

interface StepperProps {
    currentStep: number;
    numberOfSteps: number;
  }

export default function Stepper ({currentStep, numberOfSteps} : StepperProps) {
  const activeColor = (index: number) => currentStep >= index ? 'bg-cyan-700' : 'bg-gray-500'
  const isFirstStep = (index: number) => index === 0

  return (
    <div className="flex items-center">
      {Array.from({length: numberOfSteps}).map((_, index) => (
        <React.Fragment key={index}>
          {isFirstStep(index) ? null : <div className={`w-12 h-1 ${activeColor(index)}`}></div>}
          <div className={`w-6 h-6 rounded-full flex justify-center items-center p-4 text-white font-bold ${activeColor(index)}`}>{index+1}</div>
        </React.Fragment>
      ))}
    </div>
  )
}