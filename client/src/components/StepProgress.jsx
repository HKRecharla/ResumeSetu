import { Check } from 'lucide-react'

function StepProgress({ currentStep, totalSteps, stepTitles }) {
  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100

  return (
    <div className="mb-8">
      {/* Progress Bar */}
      <div className="progress-bar mb-4">
        <div 
          className="progress-bar-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step Indicators */}
      <div className="flex justify-between">
        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNum = i + 1
          const isCompleted = stepNum < currentStep
          const isCurrent = stepNum === currentStep

          return (
            <div 
              key={stepNum}
              className="flex flex-col items-center"
            >
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  transition-colors duration-200
                  ${isCompleted 
                    ? 'bg-primary-600 text-white' 
                    : isCurrent 
                      ? 'bg-primary-100 text-primary-600 border-2 border-primary-600' 
                      : 'bg-gray-100 text-gray-400'
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  stepNum
                )}
              </div>
              <span className={`
                text-xs mt-1 hidden md:block
                ${isCurrent ? 'text-primary-600 font-medium' : 'text-gray-400'}
              `}>
                {stepTitles[stepNum]?.split(' ')[0] || `Step ${stepNum}`}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default StepProgress
