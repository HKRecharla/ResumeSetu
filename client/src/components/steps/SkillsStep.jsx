import { useResume } from '../../context/ResumeContext'
import { useTranslation } from '../../hooks/useTranslation'
import { technicalSkills, softSkills, getDomainSkills } from '../../data/skillOptions'
import CheckboxGroup from '../CheckboxGroup'

function SkillsStep() {
  const { resumeData, updateNestedSection } = useResume()
  const { t } = useTranslation()
  const { skills, education } = resumeData

  // Get domain skills based on education stream
  const domainSkillOptions = getDomainSkills(education.stream)

  const handleSkillToggle = (category, skillId) => {
    const currentSkills = skills[category] || []
    const newSkills = currentSkills.includes(skillId)
      ? currentSkills.filter(id => id !== skillId)
      : [...currentSkills, skillId]
    
    updateNestedSection('skills', category, newSkills)
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
        💡 Select the skills that match your abilities. No need to type - just check the boxes!
      </p>

      {/* Technical Skills */}
      <div>
        <h3 className="section-title">{t('technical_skills')}</h3>
        <CheckboxGroup
          options={technicalSkills}
          selected={skills.technical}
          onChange={(id) => handleSkillToggle('technical', id)}
        />
      </div>

      {/* Soft Skills */}
      <div>
        <h3 className="section-title">{t('soft_skills')}</h3>
        <CheckboxGroup
          options={softSkills}
          selected={skills.soft}
          onChange={(id) => handleSkillToggle('soft', id)}
        />
      </div>

      {/* Domain Skills */}
      {domainSkillOptions.length > 0 && (
        <div>
          <h3 className="section-title">{t('domain_skills')}</h3>
          <p className="text-xs text-gray-500 mb-3">
            Based on your education in {education.stream || 'your field'}
          </p>
          <CheckboxGroup
            options={domainSkillOptions}
            selected={skills.domain}
            onChange={(id) => handleSkillToggle('domain', id)}
          />
        </div>
      )}

      {/* Selected Count */}
      <div className="text-sm text-gray-500 pt-2 border-t">
        {skills.technical.length + skills.soft.length + skills.domain.length} skills selected
      </div>
    </div>
  )
}

export default SkillsStep
