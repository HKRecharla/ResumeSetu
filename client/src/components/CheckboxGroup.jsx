import { Check } from 'lucide-react'

function CheckboxGroup({ options, selected = [], onChange, columns = 2 }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-${columns} gap-2`}>
      {options.map((option) => {
        const isSelected = selected.includes(option.id)
        
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`
              checkbox-card
              ${isSelected ? 'selected' : ''}
            `}
          >
            <div className={`
              w-5 h-5 rounded border-2 flex items-center justify-center mr-3
              transition-colors duration-150
              ${isSelected 
                ? 'bg-primary-600 border-primary-600' 
                : 'border-gray-300 bg-white'
              }
            `}>
              {isSelected && <Check className="w-3 h-3 text-white" />}
            </div>
            <span className="text-sm text-gray-700">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default CheckboxGroup
