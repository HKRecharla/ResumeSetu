import { formatEducation } from '../data/educationOptions'
import { getSkillBullets, technicalSkills, softSkills, getDomainSkills } from '../data/skillOptions'
import { cities, languages, hobbies, responsibilities } from '../data/cityOptions'

/**
 * Transform form data into structured resume JSON
 */
export function transformResumeData(formData) {
  const {
    personal = {},
    education = {},
    skills = {},
    experience = {},
    additional = {}
  } = formData

  // Transform personal information
  const personalInfo = {
    name: personal.name || '',
    email: personal.email || '',
    phone: personal.phone || '',
    city: getCityLabel(personal.city),
    linkedin: personal.linkedin || null
  }

  // Transform education
  const educationInfo = formatEducation(education)

  // Transform skills into bullet points
  const skillSections = transformSkills(skills, education.stream)

  // Transform experience
  const experienceInfo = transformExperience(experience)

  // Transform additional information
  const additionalInfo = transformAdditional(additional)

  return {
    personal: personalInfo,
    education: educationInfo,
    skills: skillSections,
    experience: experienceInfo,
    additional: additionalInfo,
    metadata: {
      createdAt: new Date().toISOString(),
      version: '1.0',
      type: 'fresher'
    }
  }
}

/**
 * Transform skills selections into professional bullet points
 */
function transformSkills(skills, educationStream) {
  const {
    technical = [],
    soft = [],
    domain = []
  } = skills

  const sections = []

  // Technical Skills
  if (technical.length > 0) {
    const bullets = getSkillBullets(technical, technicalSkills)
    sections.push({
      title: 'Technical Skills',
      bullets
    })
  }

  // Soft Skills
  if (soft.length > 0) {
    const bullets = getSkillBullets(soft, softSkills)
    sections.push({
      title: 'Core Competencies',
      bullets
    })
  }

  // Domain Skills
  if (domain.length > 0) {
    const domainSkillOptions = getDomainSkills(educationStream)
    const bullets = getSkillBullets(domain, domainSkillOptions)
    sections.push({
      title: 'Domain Skills',
      bullets
    })
  }

  return sections
}

/**
 * Transform experience data
 */
function transformExperience(experience) {
  if (!experience.hasExperience || !experience.title) {
    return null
  }

  const selectedResponsibilities = experience.responsibilities || []
  const bullets = selectedResponsibilities
    .map(respId => {
      const resp = responsibilities.find(r => r.id === respId)
      return resp ? resp.bullet : null
    })
    .filter(Boolean)

  return {
    title: experience.title,
    duration: getDurationLabel(experience.duration),
    responsibilities: bullets
  }
}

/**
 * Transform additional information
 */
function transformAdditional(additional) {
  const result = {}

  // Languages
  if (additional.languages && additional.languages.length > 0) {
    result.languages = additional.languages
      .map(langId => {
        const lang = languages.find(l => l.id === langId)
        return lang ? lang.label : null
      })
      .filter(Boolean)
  }

  // Hobbies
  if (additional.hobbies && additional.hobbies.length > 0) {
    result.interests = additional.hobbies
      .map(hobbyId => {
        const hobby = hobbies.find(h => h.id === hobbyId)
        return hobby ? hobby.label : null
      })
      .filter(Boolean)
  }

  return Object.keys(result).length > 0 ? result : null
}

/**
 * Get city label from value
 */
function getCityLabel(cityValue) {
  if (!cityValue) return ''
  const city = cities.find(c => c.value === cityValue)
  return city ? city.label : cityValue
}

/**
 * Get duration label from value
 */
function getDurationLabel(durationValue) {
  if (!durationValue) return ''
  const durations = [
    { value: '1_month', label: '1 Month' },
    { value: '2_months', label: '2 Months' },
    { value: '3_months', label: '3 Months' },
    { value: '6_months', label: '6 Months' },
    { value: '1_year', label: '1 Year' },
    { value: 'ongoing', label: 'Ongoing' }
  ]

  const duration = durations.find(d => d.value === durationValue)
  return duration ? duration.label : durationValue
}

/**
 * Generate professional summary based on form data
 */
export function generateSummary(formData) {
  const { education, skills, experience } = formData

  const qualification = education?.qualification
  const stream = education?.stream
  const hasExperience = experience?.hasExperience

  let summary = "Fresh graduate"

  if (qualification && stream) {
    summary = `Recent ${qualification} graduate in ${stream}`
  }

  const skillCount = Object.values(skills || {}).flat().length
  if (skillCount > 0) {
    summary += ` with strong technical and interpersonal skills`
  }

  if (hasExperience) {
    summary += ` and hands-on experience through internships/projects`
  }

  summary += `. Eager to contribute to organizational growth while developing professional expertise in a dynamic work environment.`

  return summary
}

/**
 * Validate form data completeness
 */
export function validateFormData(formData) {
  const errors = {}

  // Personal validation
  if (!formData.personal?.name) errors.name = 'Name is required'
  if (!formData.personal?.email) errors.email = 'Email is required'
  if (!formData.personal?.phone) errors.phone = 'Phone is required'
  if (!formData.personal?.city) errors.city = 'City is required'

  // Education validation
  if (!formData.education?.qualification) errors.qualification = 'Qualification is required'
  if (!formData.education?.stream) errors.stream = 'Stream is required'
  if (!formData.education?.institution) errors.institution = 'Institution is required'
  if (!formData.education?.year) errors.year = 'Year is required'

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export default {
  transformResumeData,
  generateSummary,
  validateFormData
}