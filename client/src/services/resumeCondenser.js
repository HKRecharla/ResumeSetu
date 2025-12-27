/**
 * Resume Condenser Service
 * Converts two-page resumes to one-page format by condensing content
 */

// Priority levels for content retention
const CONTENT_PRIORITY = {
  essential: ['personal', 'experience', 'education', 'skills'],
  important: ['summary', 'certifications'],
  optional: ['languages', 'interests', 'volunteer', 'publications', 'awards']
}

// Rules for condensing different types of content
const CONDENSING_RULES = {
  experience: {
    maxEntries: 3, // Keep only 3 most recent/relevant positions
    maxBulletsPerEntry: 3, // Max 3 bullets per position
    prioritizeRecent: true,
    keywordPriority: ['led', 'managed', 'developed', 'increased', 'improved', 'achieved']
  },
  education: {
    maxEntries: 2, // Keep primary and secondary education
    removeDetails: ['coursework', 'activities', 'thesis']
  },
  skills: {
    maxCategories: 2, // Combine into fewer categories
    maxSkillsPerCategory: 8,
    prioritizeTechnical: true
  },
  summary: {
    maxWords: 50, // Keep professional summary concise
    focusOnValue: true
  }
}

/**
 * Condenses a two-page resume to one-page format
 */
export function condenseToOnePage(resumeData) {
  if (!resumeData) {
    throw new Error('Resume data is required for condensation')
  }

  const condensedResume = JSON.parse(JSON.stringify(resumeData)) // Deep clone

  // Remove optional sections to save space
  CONTENT_PRIORITY.optional.forEach(section => {
    if (condensedResume[section]) {
      delete condensedResume[section]
    }
  })

  // Condense experience section
  if (condensedResume.experience) {
    condensedResume.experience = condenseExperienceSection(condensedResume.experience)
  }

  // Condense education section
  if (condensedResume.education) {
    condensedResume.education = condenseEducationSection(condensedResume.education)
  }

  // Condense skills section
  if (condensedResume.skills) {
    condensedResume.skills = condenseSkillsSection(condensedResume.skills)
  }

  // Condense summary
  if (condensedResume.summary) {
    condensedResume.summary = condenseSummary(condensedResume.summary)
  }

  // Remove empty sections
  Object.keys(condensedResume).forEach(key => {
    if (Array.isArray(condensedResume[key]) && condensedResume[key].length === 0) {
      delete condensedResume[key]
    }
  })

  return {
    ...condensedResume,
    format: 'one-page',
    condensedAt: new Date().toISOString(),
    originalFormat: resumeData.format || 'two-page'
  }
}

/**
 * Condenses experience section following priority rules
 */
function condenseExperienceSection(experience) {
  if (!Array.isArray(experience)) return experience

  const rules = CONDENSING_RULES.experience

  // Sort by recency and relevance
  let sortedExperience = [...experience]

  if (rules.prioritizeRecent) {
    sortedExperience.sort((a, b) => {
      // Try to parse years from duration strings
      const yearA = extractYear(a.duration)
      const yearB = extractYear(b.duration)
      return yearB - yearA // Most recent first
    })
  }

  // Keep only top entries
  const limitedExperience = sortedExperience.slice(0, rules.maxEntries)

  // Condense bullets for each entry
  return limitedExperience.map(exp => ({
    ...exp,
    responsibilities: condenseBulletPoints(
      exp.responsibilities || [],
      rules.maxBulletsPerEntry,
      rules.keywordPriority
    )
  }))
}

/**
 * Condenses bullet points by selecting the most impactful ones
 */
function condenseBulletPoints(bullets, maxBullets, priorityKeywords = []) {
  if (!Array.isArray(bullets) || bullets.length <= maxBullets) {
    return bullets
  }

  // Score bullets based on impact keywords and metrics
  const scoredBullets = bullets.map(bullet => ({
    text: bullet,
    score: scoreBulletPoint(bullet, priorityKeywords)
  }))

  // Sort by score and take top bullets
  scoredBullets.sort((a, b) => b.score - a.score)

  return scoredBullets
    .slice(0, maxBullets)
    .map(item => condenseBulletText(item.text))
}

/**
 * Scores a bullet point based on impact and relevance
 */
function scoreBulletPoint(bullet, priorityKeywords = []) {
  if (!bullet || typeof bullet !== 'string') return 0

  let score = 0
  const lowerBullet = bullet.toLowerCase()

  // Check for priority keywords
  priorityKeywords.forEach(keyword => {
    if (lowerBullet.includes(keyword.toLowerCase())) {
      score += 10
    }
  })

  // Check for quantifiable achievements (numbers, percentages)
  if (/\d+%/.test(bullet)) score += 15 // Percentages are highly valuable
  if (/\d+/.test(bullet)) score += 8   // Any numbers
  if (/\$\d+/.test(bullet)) score += 12 // Money amounts

  // Check for action verbs at start
  const actionVerbs = ['led', 'managed', 'developed', 'created', 'improved', 'increased', 'achieved', 'implemented']
  actionVerbs.forEach(verb => {
    if (lowerBullet.startsWith(verb)) {
      score += 5
    }
  })

  // Prefer longer bullets (more detail) but penalize overly long ones
  if (bullet.length > 60 && bullet.length < 120) score += 3
  if (bullet.length > 150) score -= 2

  return score
}

/**
 * Condenses bullet text while preserving key information
 */
function condenseBulletText(bullet) {
  if (!bullet || bullet.length <= 80) return bullet

  // Remove redundant words and phrases
  let condensed = bullet
    .replace(/\b(very|really|quite|extremely|absolutely)\s+/gi, '')
    .replace(/\b(in order to|for the purpose of)\b/gi, 'to')
    .replace(/\b(due to the fact that|owing to the fact that)\b/gi, 'because')
    .replace(/\b(a variety of|a wide range of|numerous)\b/gi, 'multiple')

  // Trim excess whitespace
  condensed = condensed.replace(/\s+/g, ' ').trim()

  return condensed
}

/**
 * Condenses education section
 */
function condenseEducationSection(education) {
  if (!Array.isArray(education)) return education

  const rules = CONDENSING_RULES.education

  // Keep most relevant entries
  const limitedEducation = education.slice(0, rules.maxEntries)

  // Remove detailed information to save space
  return limitedEducation.map(edu => {
    const condensed = {
      degree: edu.degree,
      school: edu.school,
      year: edu.year
    }

    // Keep GPA if it's good (3.5+)
    if (edu.gpa && parseFloat(edu.gpa) >= 3.5) {
      condensed.gpa = edu.gpa
    }

    return condensed
  })
}

/**
 * Condenses skills section
 */
function condenseSkillsSection(skills) {
  const rules = CONDENSING_RULES.skills

  if (typeof skills !== 'object') return skills

  const condensedSkills = {}

  // Handle different skill formats
  if (skills.technical) {
    if (Array.isArray(skills.technical)) {
      // Simple array format
      condensedSkills.technical = skills.technical.slice(0, rules.maxSkillsPerCategory)
    } else if (typeof skills.technical === 'object') {
      // Categorized format - combine into fewer categories
      const allTechnicalSkills = []
      Object.values(skills.technical.categories || {}).forEach(categorySkills => {
        if (Array.isArray(categorySkills)) {
          allTechnicalSkills.push(...categorySkills)
        }
      })
      condensedSkills.technical = allTechnicalSkills.slice(0, rules.maxSkillsPerCategory)
    }
  }

  // Condense soft skills
  if (skills.soft) {
    if (Array.isArray(skills.soft)) {
      condensedSkills.soft = skills.soft.slice(0, Math.floor(rules.maxSkillsPerCategory / 2))
    } else if (typeof skills.soft === 'object' && skills.soft.items) {
      condensedSkills.soft = skills.soft.items
        .slice(0, Math.floor(rules.maxSkillsPerCategory / 2))
        .map(item => typeof item === 'object' ? item.name : item)
    }
  }

  return condensedSkills
}

/**
 * Condenses professional summary
 */
function condenseSummary(summary) {
  if (!summary || typeof summary !== 'string') return summary

  const rules = CONDENSING_RULES.summary

  if (summary.split(' ').length <= rules.maxWords) {
    return summary
  }

  // Split into sentences and prioritize
  const sentences = summary.split(/[.!?]+/).filter(s => s.trim().length > 0)

  let condensed = ''
  let wordCount = 0

  for (const sentence of sentences) {
    const sentenceWords = sentence.trim().split(' ').length

    if (wordCount + sentenceWords <= rules.maxWords) {
      condensed += (condensed ? '. ' : '') + sentence.trim()
      wordCount += sentenceWords
    } else {
      break
    }
  }

  return condensed + (condensed ? '.' : '')
}

/**
 * Extracts year from duration string
 */
function extractYear(duration) {
  if (!duration) return 0

  // Look for 4-digit years in the string
  const yearMatch = duration.match(/20\d{2}/)
  if (yearMatch) {
    return parseInt(yearMatch[0])
  }

  // Handle "Present" or "Current"
  if (duration.toLowerCase().includes('present') || duration.toLowerCase().includes('current')) {
    return new Date().getFullYear()
  }

  return 0
}

/**
 * Estimates content length and suggests if condensing is needed
 */
export function shouldCondense(resumeData) {
  if (!resumeData) return false

  const checks = {
    hasOptionalSections: CONTENT_PRIORITY.optional.some(section => resumeData[section]),
    hasLongExperience: resumeData.experience && resumeData.experience.length > 3,
    hasDetailedBullets: resumeData.experience?.some(exp =>
      exp.responsibilities && exp.responsibilities.length > 4
    ),
    hasLongSummary: resumeData.summary && resumeData.summary.split(' ').length > 60,
    hasDetailedEducation: resumeData.education?.some(edu => edu.coursework || edu.activities)
  }

  return Object.values(checks).some(check => check)
}

/**
 * Estimates word count for resume sections
 */
export function estimateWordCount(resumeData) {
  if (!resumeData) return 0

  let wordCount = 0

  // Count words in text content
  const textFields = ['summary']
  textFields.forEach(field => {
    if (resumeData[field] && typeof resumeData[field] === 'string') {
      wordCount += resumeData[field].split(' ').length
    }
  })

  // Count experience bullets
  if (resumeData.experience) {
    resumeData.experience.forEach(exp => {
      if (exp.responsibilities) {
        exp.responsibilities.forEach(bullet => {
          wordCount += bullet.split(' ').length
        })
      }
    })
  }

  return wordCount
}

export default {
  condenseToOnePage,
  shouldCondense,
  estimateWordCount
}