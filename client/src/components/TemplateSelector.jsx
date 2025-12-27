import { useResume } from '../context/ResumeContext'
import { getAvailableTemplates, TEMPLATE_TYPES } from '../data/templateStyles'
import { Check } from 'lucide-react'

function TemplateSelector({ className = '' }) {
  const { selectedTemplate, setSelectedTemplate } = useResume()
  const templates = getAvailableTemplates()

  return (
    <div className={className}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Template</h3>

      <div className="space-y-3">
        {templates.map((template) => {
          const isSelected = selectedTemplate === template.id

          return (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              className={`
                w-full p-4 rounded-xl border-2 text-left transition-all duration-200
                hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-100
                ${isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300'
                }
              `}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h4 className="font-semibold text-gray-900">{template.name}</h4>
                    {isSelected && (
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {template.description}
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Template Preview Mini Cards */}
      <div className="mt-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Preview</h4>
        <div className="grid grid-cols-3 gap-2">
          {templates.map((template) => {
            const isSelected = selectedTemplate === template.id

            return (
              <button
                key={`preview-${template.id}`}
                onClick={() => setSelectedTemplate(template.id)}
                className={`
                  aspect-[3/4] rounded border-2 transition-all duration-200
                  ${isSelected
                    ? 'border-blue-500 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <div className="h-full p-2 bg-white">
                  {/* Mini template preview */}
                  <div className={`h-full flex flex-col ${getTemplatePreviewClasses(template.id)}`}>
                    <div className="h-3 bg-gray-300 rounded mb-1"></div>
                    <div className="h-1 bg-gray-200 rounded mb-2"></div>
                    <div className="h-1 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="flex-1 space-y-1">
                      <div className="h-1 bg-gray-200 rounded"></div>
                      <div className="h-1 bg-gray-200 rounded w-5/6"></div>
                      <div className="h-1 bg-gray-200 rounded w-4/5"></div>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Helper function to get preview styling for each template
function getTemplatePreviewClasses(templateId) {
  switch (templateId) {
    case TEMPLATE_TYPES.PROFESSIONAL:
      return 'p-1'
    case TEMPLATE_TYPES.MINIMAL:
      return 'p-2'
    default: // SIMPLE
      return 'p-0.5'
  }
}

export default TemplateSelector