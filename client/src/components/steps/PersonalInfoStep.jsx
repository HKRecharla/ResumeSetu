import { useResume } from '../../context/ResumeContext'
import { useTranslation } from '../../hooks/useTranslation'
import { cities } from '../../data/cityOptions'
import DropdownField from '../DropdownField'

function PersonalInfoStep() {
  const { resumeData, updateSection } = useResume()
  const { t } = useTranslation()
  const { personal } = resumeData

  const handleChange = (field, value) => {
    updateSection('personal', { [field]: value })
  }

  return (
    <div className="space-y-5">
      {/* Name */}
      <div>
        <label className="label">{t('full_name')} *</label>
        <input
          type="text"
          value={personal.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="e.g., Rahul Sharma"
          className="input-field"
        />
      </div>

      {/* Email */}
      <div>
        <label className="label">{t('email')} *</label>
        <input
          type="email"
          value={personal.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="e.g., rahul@email.com"
          className="input-field"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="label">{t('phone')} *</label>
        <input
          type="tel"
          value={personal.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          placeholder="e.g., 9876543210"
          className="input-field"
        />
      </div>

      {/* City */}
      <DropdownField
        label={t('city')}
        options={cities}
        value={personal.city}
        onChange={(value) => handleChange('city', value)}
        placeholder="Select your city"
        required
      />

      {/* LinkedIn (Optional) */}
      <div>
        <label className="label">{t('linkedin')}</label>
        <input
          type="url"
          value={personal.linkedin}
          onChange={(e) => handleChange('linkedin', e.target.value)}
          placeholder="e.g., linkedin.com/in/rahulsharma"
          className="input-field"
        />
        <p className="text-xs text-gray-500 mt-1">
          Optional - Add if you have a LinkedIn profile
        </p>
      </div>
    </div>
  )
}

export default PersonalInfoStep
