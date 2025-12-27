import { useResume } from '../../context/ResumeContext'
import { useTranslation } from '../../hooks/useTranslation'
import { languages, hobbies } from '../../data/cityOptions'
import CheckboxGroup from '../CheckboxGroup'

function AdditionalStep() {
  const { resumeData, updateNestedSection } = useResume()
  const { t } = useTranslation()
  const { additional } = resumeData

  const handleLanguageToggle = (langId) => {
    const current = additional.languages || []
    const updated = current.includes(langId)
      ? current.filter(id => id !== langId)
      : [...current, langId]
    
    updateNestedSection('additional', 'languages', updated)
  }

  const handleHobbyToggle = (hobbyId) => {
    const current = additional.hobbies || []
    const updated = current.includes(hobbyId)
      ? current.filter(id => id !== hobbyId)
      : [...current, hobbyId]
    
    updateNestedSection('additional', 'hobbies', updated)
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-600 bg-green-50 p-3 rounded-lg">
        ✨ Almost done! Add some personal touches to make your resume stand out.
      </p>

      {/* Languages */}
      <div>
        <h3 className="section-title">{t('languages_known')}</h3>
        <p className="text-xs text-gray-500 mb-3">
          Select all languages you can speak or write
        </p>
        <CheckboxGroup
          options={languages}
          selected={additional.languages}
          onChange={handleLanguageToggle}
          columns={2}
        />
      </div>

      {/* Hobbies */}
      <div>
        <h3 className="section-title">{t('hobbies')}</h3>
        <p className="text-xs text-gray-500 mb-3">
          Select your hobbies and interests (optional but recommended)
        </p>
        <CheckboxGroup
          options={hobbies}
          selected={additional.hobbies}
          onChange={handleHobbyToggle}
          columns={2}
        />
      </div>

      {/* Summary */}
      <div className="text-sm text-gray-500 pt-2 border-t">
        {additional.languages?.length || 0} languages, {additional.hobbies?.length || 0} hobbies selected
      </div>
    </div>
  )
}

export default AdditionalStep
