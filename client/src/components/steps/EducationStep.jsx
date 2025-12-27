import { useResume } from '../../context/ResumeContext'
import { useTranslation } from '../../hooks/useTranslation'
import { qualifications, getStreams, completionYears } from '../../data/educationOptions'

function EducationStep() {
  const { resumeData, updateSection } = useResume()
  const { t } = useTranslation()
  const { education } = resumeData

  const handleChange = (field, value) => {
    updateSection('education', { [field]: value })
    
    // Reset stream when qualification changes
    if (field === 'qualification') {
      updateSection('education', { stream: '' })
    }
  }

  const streams = getStreams(education.qualification)

  return (
    <div className="space-y-5">
      {/* Qualification */}
      <div>
        <label className="label">{t('qualification')} *</label>
        <select
          value={education.qualification}
          onChange={(e) => handleChange('qualification', e.target.value)}
          className="input-field"
        >
          <option value="">Select qualification</option>
          {qualifications.map((qual) => (
            <option key={qual.value} value={qual.value}>
              {qual.label}
            </option>
          ))}
        </select>
      </div>

      {/* Stream */}
      {education.qualification && streams.length > 1 && (
        <div>
          <label className="label">{t('stream')} *</label>
          <select
            value={education.stream}
            onChange={(e) => handleChange('stream', e.target.value)}
            className="input-field"
          >
            <option value="">Select stream/branch</option>
            {streams.map((stream) => (
              <option key={stream.value} value={stream.value}>
                {stream.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Institution */}
      <div>
        <label className="label">{t('institution')} *</label>
        <input
          type="text"
          value={education.institution}
          onChange={(e) => handleChange('institution', e.target.value)}
          placeholder="e.g., Delhi University"
          className="input-field"
        />
      </div>

      {/* Year of Completion */}
      <div>
        <label className="label">{t('year_completion')} *</label>
        <select
          value={education.year}
          onChange={(e) => handleChange('year', e.target.value)}
          className="input-field"
        >
          <option value="">Select year</option>
          {completionYears.map((year) => (
            <option key={year.value} value={year.value}>
              {year.label}
            </option>
          ))}
        </select>
      </div>

      {/* Score */}
      <div>
        <label className="label">{t('score')}</label>
        <input
          type="text"
          value={education.score}
          onChange={(e) => handleChange('score', e.target.value)}
          placeholder="e.g., 75% or 8.5 CGPA"
          className="input-field"
        />
        <p className="text-xs text-gray-500 mt-1">
          Enter percentage or CGPA
        </p>
      </div>
    </div>
  )
}

export default EducationStep
