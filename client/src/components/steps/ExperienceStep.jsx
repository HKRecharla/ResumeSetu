import { useState } from 'react'
import { useResume } from '../../context/ResumeContext'
import { useTranslation } from '../../hooks/useTranslation'
import { durations, responsibilities } from '../../data/cityOptions'
import CheckboxGroup from '../CheckboxGroup'
import { Plus, Trash2 } from 'lucide-react'

function ExperienceStep() {
  const { resumeData, updateSection, addExperience } = useResume()
  const { t } = useTranslation()
  const { experience } = resumeData

  const [showForm, setShowForm] = useState(experience.hasExperience)
  const [currentExp, setCurrentExp] = useState({
    title: '',
    duration: '',
    responsibilities: []
  })

  const handleHasExperience = (value) => {
    updateSection('experience', { hasExperience: value })
    setShowForm(value)
  }

  const handleExpChange = (field, value) => {
    setCurrentExp(prev => ({ ...prev, [field]: value }))
  }

  const handleResponsibilityToggle = (id) => {
    const current = currentExp.responsibilities
    const updated = current.includes(id)
      ? current.filter(r => r !== id)
      : [...current, id]
    setCurrentExp(prev => ({ ...prev, responsibilities: updated }))
  }

  const handleAddExperience = () => {
    if (currentExp.title && currentExp.duration) {
      addExperience(currentExp)
      setCurrentExp({ title: '', duration: '', responsibilities: [] })
    }
  }

  const handleRemoveExperience = (index) => {
    const newItems = experience.items.filter((_, i) => i !== index)
    updateSection('experience', { items: newItems })
  }

  return (
    <div className="space-y-6">
      {/* Has Experience Question */}
      <div>
        <label className="label">{t('have_experience')}</label>
        <div className="flex gap-4 mt-2">
          <button
            type="button"
            onClick={() => handleHasExperience(true)}
            className={`
              px-6 py-2 rounded-lg border-2 font-medium transition-colors
              ${experience.hasExperience 
                ? 'border-primary-500 bg-primary-50 text-primary-700' 
                : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }
            `}
          >
            {t('yes')}
          </button>
          <button
            type="button"
            onClick={() => handleHasExperience(false)}
            className={`
              px-6 py-2 rounded-lg border-2 font-medium transition-colors
              ${!experience.hasExperience 
                ? 'border-primary-500 bg-primary-50 text-primary-700' 
                : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }
            `}
          >
            {t('no')}
          </button>
        </div>
      </div>

      {/* Experience Form */}
      {showForm && (
        <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
          {/* Existing Experiences */}
          {experience.items.length > 0 && (
            <div className="space-y-2 mb-4">
              <h4 className="font-medium text-gray-700">Added Experiences:</h4>
              {experience.items.map((exp, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-3 bg-white rounded-lg border"
                >
                  <div>
                    <div className="font-medium">{exp.title}</div>
                    <div className="text-sm text-gray-500">
                      {durations.find(d => d.value === exp.duration)?.label}
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveExperience(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add New Experience */}
          <div>
            <label className="label">{t('project_title')}</label>
            <input
              type="text"
              value={currentExp.title}
              onChange={(e) => handleExpChange('title', e.target.value)}
              placeholder="e.g., Summer Internship at XYZ Company"
              className="input-field"
            />
          </div>

          <div>
            <label className="label">{t('duration')}</label>
            <select
              value={currentExp.duration}
              onChange={(e) => handleExpChange('duration', e.target.value)}
              className="input-field"
            >
              <option value="">Select duration</option>
              {durations.map((dur) => (
                <option key={dur.value} value={dur.value}>
                  {dur.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">{t('responsibilities')}</label>
            <p className="text-xs text-gray-500 mb-2">
              Select what you did during this experience
            </p>
            <CheckboxGroup
              options={responsibilities}
              selected={currentExp.responsibilities}
              onChange={handleResponsibilityToggle}
              columns={1}
            />
          </div>

          <button
            type="button"
            onClick={handleAddExperience}
            disabled={!currentExp.title || !currentExp.duration}
            className="btn-outline w-full flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            {t('add_experience')}
          </button>
        </div>
      )}

      {/* No Experience Message */}
      {!showForm && (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-600">
            No problem! We'll highlight your education and skills instead.
          </p>
        </div>
      )}
    </div>
  )
}

export default ExperienceStep
