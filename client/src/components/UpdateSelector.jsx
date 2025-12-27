import { useState } from 'react'
import {
  BriefcaseIcon,
  GraduationCapIcon,
  AwardIcon,
  UserIcon,
  CheckCircleIcon,
  PlusCircleIcon
} from 'lucide-react'

const UPDATE_OPTIONS = [
  {
    id: 'experience',
    icon: BriefcaseIcon,
    label: 'Add new job/experience',
    description: 'Add a new role, internship, or update existing work experience',
    priority: 'high'
  },
  {
    id: 'skills',
    icon: AwardIcon,
    label: 'Add new skills',
    description: 'Update your skill set with new technical or soft skills',
    priority: 'high'
  },
  {
    id: 'education',
    icon: GraduationCapIcon,
    label: 'Update education',
    description: 'Add new qualifications, courses, or certifications',
    priority: 'medium'
  },
  {
    id: 'certifications',
    icon: AwardIcon,
    label: 'Add certifications',
    description: 'Include professional certifications and licenses',
    priority: 'medium'
  },
  {
    id: 'contact',
    icon: UserIcon,
    label: 'Update contact info',
    description: 'Change phone number, email, or location',
    priority: 'low'
  },
  {
    id: 'summary',
    icon: UserIcon,
    label: 'Update professional summary',
    description: 'Revise your professional summary or objective',
    priority: 'medium'
  }
]

function UpdateSelector({
  selectedUpdates = [],
  onSelectionChange,
  onContinue,
  className = ''
}) {
  const [selections, setSelections] = useState(new Set(selectedUpdates))

  const handleToggleSelection = (optionId) => {
    const newSelections = new Set(selections)

    if (newSelections.has(optionId)) {
      newSelections.delete(optionId)
    } else {
      newSelections.add(optionId)
    }

    setSelections(newSelections)

    if (onSelectionChange) {
      onSelectionChange(Array.from(newSelections))
    }
  }

  const handleContinue = () => {
    if (onContinue && selections.size > 0) {
      onContinue(Array.from(selections))
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          What would you like to update?
        </h2>
        <p className="text-gray-600">
          Select all the sections you want to add or improve
        </p>
      </div>

      {/* Options Grid */}
      <div className="space-y-3">
        {UPDATE_OPTIONS.map((option) => {
          const Icon = option.icon
          const isSelected = selections.has(option.id)

          return (
            <div
              key={option.id}
              onClick={() => handleToggleSelection(option.id)}
              className={`
                relative border rounded-lg p-4 cursor-pointer transition-all duration-200
                ${isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }
              `}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center transition-colors
                  ${isSelected
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600'
                  }
                `}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`font-medium ${isSelected ? 'text-blue-900' : 'text-gray-900'}`}>
                      {option.label}
                    </h3>

                    {/* Priority Badge */}
                    <span className={`
                      text-xs px-2 py-1 rounded-full border font-medium
                      ${getPriorityColor(option.priority)}
                    `}>
                      {option.priority} impact
                    </span>
                  </div>

                  <p className={`text-sm ${isSelected ? 'text-blue-700' : 'text-gray-600'}`}>
                    {option.description}
                  </p>
                </div>

                {/* Selection Indicator */}
                <div className={`
                  w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
                  ${isSelected
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                  }
                `}>
                  {isSelected && (
                    <CheckCircleIcon className="w-3 h-3 text-white" />
                  )}
                </div>
              </div>

              {/* Selection Overlay */}
              {isSelected && (
                <div className="absolute inset-0 rounded-lg ring-2 ring-blue-500 ring-offset-2 pointer-events-none" />
              )}
            </div>
          )
        })}
      </div>

      {/* Selection Summary */}
      {selections.size > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <PlusCircleIcon className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">
              Selected {selections.size} update{selections.size !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {Array.from(selections).map((selectionId) => {
              const option = UPDATE_OPTIONS.find(opt => opt.id === selectionId)
              return (
                <span
                  key={selectionId}
                  className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
                >
                  {option?.label}
                </span>
              )
            })}
          </div>
        </div>
      )}

      {/* Continue Button */}
      <button
        onClick={handleContinue}
        disabled={selections.size === 0}
        className={`
          w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200
          ${selections.size > 0
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }
        `}
      >
        {selections.size === 0
          ? 'Select updates to continue'
          : `Continue with ${selections.size} update${selections.size !== 1 ? 's' : ''}`
        }
      </button>
    </div>
  )
}

export default UpdateSelector