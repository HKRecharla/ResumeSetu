import { useState, useEffect } from 'react'
import { useResume } from '../context/ResumeContext'
import { useTranslation } from '../hooks/useTranslation'
import { Save, X } from 'lucide-react'

// Import step components for reuse
import PersonalInfoStep from './steps/PersonalInfoStep'
import EducationStep from './steps/EducationStep'
import SkillsStep from './steps/SkillsStep'
import ExperienceStep from './steps/ExperienceStep'
import AdditionalStep from './steps/AdditionalStep'

function SectionEditor({ sectionType, sectionData, onSave, onCancel }) {
  const { updateSection } = useResume()
  const { t } = useTranslation()
  const [hasChanges, setHasChanges] = useState(false)

  // Track changes to enable save button
  useEffect(() => {
    setHasChanges(false) // Reset on section change
  }, [sectionType])

  const handleSave = () => {
    onSave()
    setHasChanges(false)
  }

  const handleCancel = () => {
    onCancel()
    setHasChanges(false)
  }

  // Mark as having changes when user interacts
  const markChanged = () => {
    setHasChanges(true)
  }

  const renderSectionContent = () => {
    switch (sectionType) {
      case 'personal':
        return (
          <div onClick={markChanged}>
            <PersonalInfoStep />
          </div>
        )

      case 'education':
        return (
          <div onClick={markChanged}>
            <EducationStep />
          </div>
        )

      case 'skills':
        return (
          <div onClick={markChanged}>
            <SkillsStep />
          </div>
        )

      case 'experience':
        return (
          <div onClick={markChanged}>
            <ExperienceStep />
          </div>
        )

      case 'additional':
        return (
          <div onClick={markChanged}>
            <AdditionalStep />
          </div>
        )

      default:
        return (
          <div className="text-center py-8 text-gray-500">
            Section editor not available
          </div>
        )
    }
  }

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-3 border-b">
        <h3 className="text-lg font-semibold text-gray-900">
          Edit {getSectionTitle(sectionType, t)}
        </h3>

        {hasChanges && (
          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded">
            Unsaved changes
          </span>
        )}
      </div>

      {/* Section Content */}
      <div className="max-h-96 overflow-y-auto">
        {renderSectionContent()}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3 pt-3 border-t">
        <button
          onClick={handleCancel}
          className="px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
          <X className="w-4 h-4" />
          Cancel
        </button>

        <button
          onClick={handleSave}
          disabled={!hasChanges}
          className={`
            px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2
            ${hasChanges
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          <Save className="w-4 h-4" />
          {hasChanges ? 'Save Changes' : 'Saved'}
        </button>
      </div>

      {/* Help Text */}
      <div className="text-xs text-gray-500 bg-blue-50 p-3 rounded">
        💡 Changes are automatically saved as you type. The preview updates in real-time.
      </div>
    </div>
  )
}

// Helper function to get section title
function getSectionTitle(sectionType, t) {
  switch (sectionType) {
    case 'personal':
      return t('personal_info')
    case 'education':
      return t('education')
    case 'skills':
      return t('skills')
    case 'experience':
      return t('experience')
    case 'additional':
      return t('additional')
    default:
      return 'Section'
  }
}

export default SectionEditor