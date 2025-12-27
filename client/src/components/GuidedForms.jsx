import { useState, useEffect } from 'react'
import {
  PlusIcon,
  XIcon,
  BriefcaseIcon,
  GraduationCapIcon,
  AwardIcon,
  UserIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  FileTextIcon
} from 'lucide-react'

function GuidedForms({ selectedUpdates, resumeData, onDataUpdate, onComplete }) {
  const [currentFormIndex, setCurrentFormIndex] = useState(0)
  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})

  useEffect(() => {
    // Initialize form data from existing resume
    const initialData = {}
    selectedUpdates.forEach(updateType => {
      initialData[updateType] = getInitialDataForUpdate(updateType, resumeData)
    })
    setFormData(initialData)
  }, [selectedUpdates, resumeData])

  const getInitialDataForUpdate = (updateType, resume) => {
    switch (updateType) {
      case 'experience':
        return resume?.experience || []
      case 'education':
        return resume?.education || []
      case 'skills':
        return resume?.skills || { technical: [], soft: [] }
      case 'certifications':
        return resume?.certifications || []
      case 'contact':
        return resume?.personal || {}
      case 'summary':
        return resume?.summary || ''
      default:
        return null
    }
  }

  const handleFormChange = (updateType, newData) => {
    setFormData(prev => ({
      ...prev,
      [updateType]: newData
    }))
    setErrors(prev => ({ ...prev, [updateType]: null }))
  }

  const validateCurrentForm = () => {
    const currentUpdate = selectedUpdates[currentFormIndex]
    const data = formData[currentUpdate]

    switch (currentUpdate) {
      case 'experience':
        if (!data || data.length === 0) {
          setErrors(prev => ({ ...prev, experience: 'Please add at least one work experience' }))
          return false
        }
        break
      case 'education':
        if (!data || data.length === 0) {
          setErrors(prev => ({ ...prev, education: 'Please add at least one education entry' }))
          return false
        }
        break
      case 'contact':
        if (!data?.name || !data?.email) {
          setErrors(prev => ({ ...prev, contact: 'Name and email are required' }))
          return false
        }
        break
    }
    return true
  }

  const handleNext = () => {
    if (!validateCurrentForm()) return

    if (currentFormIndex < selectedUpdates.length - 1) {
      setCurrentFormIndex(prev => prev + 1)
    } else {
      onDataUpdate(formData)
      onComplete()
    }
  }

  const handleBack = () => {
    if (currentFormIndex > 0) {
      setCurrentFormIndex(prev => prev - 1)
    }
  }

  const renderExperienceForm = () => {
    const experiences = formData.experience || []

    const addExperience = () => {
      const newExp = {
        title: '',
        company: '',
        duration: '',
        responsibilities: ['']
      }
      handleFormChange('experience', [...experiences, newExp])
    }

    const removeExperience = (index) => {
      const updated = experiences.filter((_, i) => i !== index)
      handleFormChange('experience', updated)
    }

    const updateExperience = (index, field, value) => {
      const updated = experiences.map((exp, i) =>
        i === index ? { ...exp, [field]: value } : exp
      )
      handleFormChange('experience', updated)
    }

    const addResponsibility = (expIndex) => {
      const updated = experiences.map((exp, i) =>
        i === expIndex ? { ...exp, responsibilities: [...exp.responsibilities, ''] } : exp
      )
      handleFormChange('experience', updated)
    }

    const updateResponsibility = (expIndex, respIndex, value) => {
      const updated = experiences.map((exp, i) =>
        i === expIndex ? {
          ...exp,
          responsibilities: exp.responsibilities.map((resp, j) => j === respIndex ? value : resp)
        } : exp
      )
      handleFormChange('experience', updated)
    }

    const removeResponsibility = (expIndex, respIndex) => {
      const updated = experiences.map((exp, i) =>
        i === expIndex ? {
          ...exp,
          responsibilities: exp.responsibilities.filter((_, j) => j !== respIndex)
        } : exp
      )
      handleFormChange('experience', updated)
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <BriefcaseIcon className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Work Experience</h3>
        </div>

        {experiences.map((exp, expIndex) => (
          <div key={expIndex} className="border rounded-lg p-4 space-y-4">
            <div className="flex justify-between items-start">
              <h4 className="font-medium text-gray-900">Experience {expIndex + 1}</h4>
              {experiences.length > 1 && (
                <button
                  onClick={() => removeExperience(expIndex)}
                  className="text-red-500 hover:text-red-700"
                >
                  <XIcon className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Job Title"
                value={exp.title}
                onChange={(e) => updateExperience(expIndex, 'title', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Company Name"
                value={exp.company}
                onChange={(e) => updateExperience(expIndex, 'company', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Duration (e.g., 2021-2023)"
                value={exp.duration}
                onChange={(e) => updateExperience(expIndex, 'duration', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Responsibilities & Achievements
              </label>
              {exp.responsibilities.map((resp, respIndex) => (
                <div key={respIndex} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Describe your responsibility or achievement"
                    value={resp}
                    onChange={(e) => updateResponsibility(expIndex, respIndex, e.target.value)}
                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {exp.responsibilities.length > 1 && (
                    <button
                      onClick={() => removeResponsibility(expIndex, respIndex)}
                      className="p-3 text-red-500 hover:text-red-700"
                    >
                      <XIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addResponsibility(expIndex)}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                <PlusIcon className="w-4 h-4" />
                Add Responsibility
              </button>
            </div>
          </div>
        ))}

        <button
          onClick={addExperience}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <PlusIcon className="w-5 h-5" />
          Add Work Experience
        </button>

        {errors.experience && (
          <p className="text-red-600 text-sm">{errors.experience}</p>
        )}
      </div>
    )
  }

  const renderEducationForm = () => {
    const education = formData.education || []

    const addEducation = () => {
      const newEdu = {
        degree: '',
        school: '',
        year: '',
        gpa: ''
      }
      handleFormChange('education', [...education, newEdu])
    }

    const removeEducation = (index) => {
      const updated = education.filter((_, i) => i !== index)
      handleFormChange('education', updated)
    }

    const updateEducation = (index, field, value) => {
      const updated = education.map((edu, i) =>
        i === index ? { ...edu, [field]: value } : edu
      )
      handleFormChange('education', updated)
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <GraduationCapIcon className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Education</h3>
        </div>

        {education.map((edu, index) => (
          <div key={index} className="border rounded-lg p-4 space-y-4">
            <div className="flex justify-between items-start">
              <h4 className="font-medium text-gray-900">Education {index + 1}</h4>
              {education.length > 1 && (
                <button
                  onClick={() => removeEducation(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <XIcon className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Degree (e.g., Bachelor of Science)"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
              />
              <input
                type="text"
                placeholder="School/University Name"
                value={edu.school}
                onChange={(e) => updateEducation(index, 'school', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Year of Graduation"
                value={edu.year}
                onChange={(e) => updateEducation(index, 'year', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="GPA (Optional)"
                value={edu.gpa}
                onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
              />
            </div>
          </div>
        ))}

        <button
          onClick={addEducation}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <PlusIcon className="w-5 h-5" />
          Add Education
        </button>

        {errors.education && (
          <p className="text-red-600 text-sm">{errors.education}</p>
        )}
      </div>
    )
  }

  const renderSkillsForm = () => {
    const skills = formData.skills || { technical: [], soft: [] }

    const addSkill = (category, skill) => {
      if (skill.trim() && !skills[category].includes(skill.trim())) {
        const updated = {
          ...skills,
          [category]: [...skills[category], skill.trim()]
        }
        handleFormChange('skills', updated)
      }
    }

    const removeSkill = (category, index) => {
      const updated = {
        ...skills,
        [category]: skills[category].filter((_, i) => i !== index)
      }
      handleFormChange('skills', updated)
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <AwardIcon className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Skills</h3>
        </div>

        {/* Technical Skills */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">Technical Skills</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {skills.technical.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {skill}
                <button
                  onClick={() => removeSkill('technical', index)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <XIcon className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <SkillInput onAddSkill={(skill) => addSkill('technical', skill)} />
        </div>

        {/* Soft Skills */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">Soft Skills</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {skills.soft.map((skill, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {skill}
                <button
                  onClick={() => removeSkill('soft', index)}
                  className="text-green-600 hover:text-green-800"
                >
                  <XIcon className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <SkillInput onAddSkill={(skill) => addSkill('soft', skill)} />
        </div>
      </div>
    )
  }

  const renderCertificationsForm = () => {
    const certifications = formData.certifications || []

    const addCertification = () => {
      const newCert = {
        name: '',
        issuer: '',
        date: '',
        credentialId: ''
      }
      handleFormChange('certifications', [...certifications, newCert])
    }

    const removeCertification = (index) => {
      const updated = certifications.filter((_, i) => i !== index)
      handleFormChange('certifications', updated)
    }

    const updateCertification = (index, field, value) => {
      const updated = certifications.map((cert, i) =>
        i === index ? { ...cert, [field]: value } : cert
      )
      handleFormChange('certifications', updated)
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <AwardIcon className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Certifications</h3>
        </div>

        {certifications.map((cert, index) => (
          <div key={index} className="border rounded-lg p-4 space-y-4">
            <div className="flex justify-between items-start">
              <h4 className="font-medium text-gray-900">Certification {index + 1}</h4>
              <button
                onClick={() => removeCertification(index)}
                className="text-red-500 hover:text-red-700"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Certification Name"
                value={cert.name}
                onChange={(e) => updateCertification(index, 'name', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
              />
              <input
                type="text"
                placeholder="Issuing Organization"
                value={cert.issuer}
                onChange={(e) => updateCertification(index, 'issuer', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Date Obtained"
                value={cert.date}
                onChange={(e) => updateCertification(index, 'date', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Credential ID (Optional)"
                value={cert.credentialId}
                onChange={(e) => updateCertification(index, 'credentialId', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
              />
            </div>
          </div>
        ))}

        <button
          onClick={addCertification}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <PlusIcon className="w-5 h-5" />
          Add Certification
        </button>
      </div>
    )
  }

  const renderContactForm = () => {
    const contact = formData.contact || {}

    const updateContact = (field, value) => {
      const updated = { ...contact, [field]: value }
      handleFormChange('contact', updated)
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <UserIcon className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <UserIcon className="w-4 h-4 inline mr-1" />
              Full Name *
            </label>
            <input
              type="text"
              placeholder="Your full name"
              value={contact.name || ''}
              onChange={(e) => updateContact('name', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MailIcon className="w-4 h-4 inline mr-1" />
              Email Address *
            </label>
            <input
              type="email"
              placeholder="your.email@example.com"
              value={contact.email || ''}
              onChange={(e) => updateContact('email', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <PhoneIcon className="w-4 h-4 inline mr-1" />
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={contact.phone || ''}
              onChange={(e) => updateContact('phone', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPinIcon className="w-4 h-4 inline mr-1" />
              Location
            </label>
            <input
              type="text"
              placeholder="City, State, Country"
              value={contact.location || ''}
              onChange={(e) => updateContact('location', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {errors.contact && (
          <p className="text-red-600 text-sm">{errors.contact}</p>
        )}
      </div>
    )
  }

  const renderSummaryForm = () => {
    const summary = formData.summary || ''

    const updateSummary = (value) => {
      handleFormChange('summary', value)
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <FileTextIcon className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Professional Summary</h3>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Write a brief professional summary (2-3 sentences)
          </label>
          <textarea
            placeholder="Experienced professional with expertise in... Proven track record of... Seeking to leverage..."
            value={summary}
            onChange={(e) => updateSummary(e.target.value)}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
          <p className="text-sm text-gray-500">
            {summary.length} characters. Aim for 150-300 characters for best results.
          </p>
        </div>
      </div>
    )
  }

  const renderCurrentForm = () => {
    const currentUpdate = selectedUpdates[currentFormIndex]

    switch (currentUpdate) {
      case 'experience':
        return renderExperienceForm()
      case 'education':
        return renderEducationForm()
      case 'skills':
        return renderSkillsForm()
      case 'certifications':
        return renderCertificationsForm()
      case 'contact':
        return renderContactForm()
      case 'summary':
        return renderSummaryForm()
      default:
        return <div>Unknown form type: {currentUpdate}</div>
    }
  }

  if (selectedUpdates.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No updates selected. Please go back and select what you'd like to update.</p>
      </div>
    )
  }

  const currentUpdate = selectedUpdates[currentFormIndex]
  const progress = ((currentFormIndex + 1) / selectedUpdates.length) * 100

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">
            Step {currentFormIndex + 1} of {selectedUpdates.length}
          </h2>
          <span className="text-sm text-gray-600">
            {Math.round(progress)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Current Form */}
      <div className="bg-white rounded-lg border p-6">
        {renderCurrentForm()}
      </div>

      {/* Navigation */}
      <div className="flex justify-between gap-4">
        <button
          onClick={handleBack}
          disabled={currentFormIndex === 0}
          className={`
            px-6 py-2 rounded-lg font-medium transition-colors duration-200
            ${currentFormIndex === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }
          `}
        >
          Back
        </button>

        <button
          onClick={handleNext}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
        >
          {currentFormIndex === selectedUpdates.length - 1 ? 'Complete' : 'Next'}
        </button>
      </div>
    </div>
  )
}

// Helper component for adding skills
function SkillInput({ onAddSkill }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onAddSkill(inputValue.trim())
      setInputValue('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="Type skill and press Enter"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
      >
        Add
      </button>
    </form>
  )
}

export default GuidedForms