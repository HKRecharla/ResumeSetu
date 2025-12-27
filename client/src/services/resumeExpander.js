/**
 * Resume Expander Service
 * Converts one-page resumes to two-page format with expanded content
 */

// Expansion templates for different experience levels
const EXPANSION_TEMPLATES = {
  bullets: {
    // Expands single action bullets into more detailed descriptions
    'Developed web applications': [
      'Designed and developed responsive web applications using modern JavaScript frameworks',
      'Implemented user-friendly interfaces with focus on accessibility and performance optimization',
      'Collaborated with UX/UI designers to translate mockups into functional web components'
    ],
    'Managed team': [
      'Led cross-functional teams of 5-8 members through complete project lifecycle',
      'Conducted regular one-on-one meetings and performance reviews with team members',
      'Implemented agile methodologies to improve team productivity by 25%'
    ],
    'Analyzed data': [
      'Performed comprehensive data analysis using SQL and Python to identify trends and insights',
      'Created detailed reports and visualizations for executive leadership team',
      'Developed automated data processing pipelines to reduce manual work by 40%'
    ],
    'Collaborated with teams': [
      'Worked closely with product managers and designers in agile development environment',
      'Participated in daily standups, sprint planning, and retrospective meetings',
      'Facilitated knowledge sharing sessions and mentored junior team members'
    ]
  },
  sections: {
    // Additional sections that can be added for two-page format
    languages: {
      title: 'Languages',
      content: [
        'English (Native/Fluent)',
        'Spanish (Conversational)',
        'French (Basic)'
      ]
    },
    interests: {
      title: 'Interests & Hobbies',
      content: [
        'Open source contributions and side projects',
        'Photography and digital art creation',
        'Hiking and outdoor adventure activities',
        'Reading technology blogs and industry publications'
      ]
    },
    volunteer: {
      title: 'Volunteer Experience',
      content: [
        {
          title: 'Volunteer Developer',
          organization: 'Local Non-Profit Tech Initiative',
          duration: '2022 - Present',
          description: 'Develop and maintain website for local community organization'
        }
      ]
    },
    publications: {
      title: 'Publications & Articles',
      content: [
        '"Modern Web Development Practices" - Tech Blog (2023)',
        '"Building Scalable Applications" - Industry Magazine (2022)'
      ]
    }
  }
}

/**
 * Expands a one-page resume to two-page format
 */
export function expandToTwoPage(resumeData) {
  if (!resumeData) {
    throw new Error('Resume data is required for expansion')
  }

  const expandedResume = JSON.parse(JSON.stringify(resumeData)) // Deep clone

  // Expand experience bullets
  if (expandedResume.experience) {
    expandedResume.experience = expandedResume.experience.map(exp => ({
      ...exp,
      responsibilities: expandBulletPoints(exp.responsibilities || [])
    }))
  }

  // Add professional summary if not present
  if (!expandedResume.summary || expandedResume.summary.length < 100) {
    expandedResume.summary = generateExpandedSummary(resumeData)
  }

  // Add additional sections for two-page format
  expandedResume.languages = EXPANSION_TEMPLATES.sections.languages.content
  expandedResume.interests = EXPANSION_TEMPLATES.sections.interests.content

  // Add volunteer experience if experience is limited
  if (expandedResume.experience && expandedResume.experience.length < 3) {
    expandedResume.volunteer = EXPANSION_TEMPLATES.sections.volunteer.content
  }

  // Expand skills section with categories
  if (expandedResume.skills) {
    expandedResume.skills = expandSkillsSection(expandedResume.skills)
  }

  // Add more detailed education info
  if (expandedResume.education) {
    expandedResume.education = expandEducationSection(expandedResume.education)
  }

  return {
    ...expandedResume,
    format: 'two-page',
    expandedAt: new Date().toISOString(),
    originalFormat: resumeData.format || 'one-page'
  }
}

/**
 * Expands bullet points with more detail
 */
function expandBulletPoints(bullets) {
  if (!Array.isArray(bullets)) return bullets

  const expandedBullets = []

  bullets.forEach(bullet => {
    // Find matching expansion template
    const matchingTemplate = findBulletTemplate(bullet)

    if (matchingTemplate) {
      // Use expanded template
      expandedBullets.push(...matchingTemplate)
    } else {
      // Enhance existing bullet with more detail
      const enhanced = enhanceBullet(bullet)
      expandedBullets.push(...enhanced)
    }
  })

  return expandedBullets
}

/**
 * Finds matching expansion template for a bullet point
 */
function findBulletTemplate(bullet) {
  const normalizedBullet = bullet.toLowerCase()

  for (const [template, expansions] of Object.entries(EXPANSION_TEMPLATES.bullets)) {
    if (normalizedBullet.includes(template.toLowerCase().split(' ')[0])) {
      return expansions
    }
  }

  return null
}

/**
 * Enhances a bullet point with more detail
 */
function enhanceBullet(bullet) {
  if (bullet.length > 80) {
    // Already detailed, split into multiple points if possible
    return [bullet]
  }

  // Add context, method, and result structure
  const enhancements = []

  // Original bullet
  enhancements.push(bullet)

  // Add method/approach
  if (bullet.toLowerCase().includes('develop') || bullet.toLowerCase().includes('creat')) {
    enhancements.push(`Utilized modern development methodologies and best practices in implementation`)
  }

  // Add result/impact
  enhancements.push(`Resulted in improved efficiency and user satisfaction`)

  return enhancements.slice(0, 2) // Limit to avoid over-expansion
}

/**
 * Generates an expanded professional summary
 */
function generateExpandedSummary(resumeData) {
  const name = resumeData.personal?.name || 'Professional'
  const experience = resumeData.experience || []
  const skills = resumeData.skills || {}

  let summary = `Experienced professional with ${experience.length > 0 ? `${experience.length}+` : 'several'} years of expertise in `

  // Add primary skills
  if (skills.technical && skills.technical.length > 0) {
    summary += `${skills.technical.slice(0, 3).join(', ')} and related technologies. `
  } else {
    summary += `their field of expertise. `
  }

  // Add experience highlight
  if (experience.length > 0) {
    const latestRole = experience[0]
    summary += `Proven track record in ${latestRole.title?.toLowerCase() || 'professional roles'} with demonstrated ability to `
  }

  summary += `deliver high-quality results in collaborative team environments. ` +
            `Strong analytical and problem-solving skills with a passion for continuous learning and innovation. ` +
            `Seeking to leverage expertise and experience to contribute to organizational success and growth.`

  return summary
}

/**
 * Expands skills section with categories and proficiency levels
 */
function expandSkillsSection(skills) {
  const expandedSkills = {}

  if (skills.technical) {
    expandedSkills.technical = {
      title: 'Technical Skills',
      categories: {
        'Programming Languages': skills.technical.filter(skill =>
          ['javascript', 'python', 'java', 'c++', 'c#', 'php', 'ruby'].includes(skill.toLowerCase())
        ),
        'Frameworks & Libraries': skills.technical.filter(skill =>
          ['react', 'angular', 'vue', 'nodejs', 'express', 'django'].includes(skill.toLowerCase())
        ),
        'Tools & Technologies': skills.technical.filter(skill =>
          ['git', 'docker', 'aws', 'azure', 'mysql', 'mongodb'].includes(skill.toLowerCase())
        )
      }
    }
  }

  if (skills.soft) {
    expandedSkills.soft = {
      title: 'Core Competencies',
      items: skills.soft.map(skill => ({
        name: skill,
        description: getSkillDescription(skill)
      }))
    }
  }

  return expandedSkills
}

/**
 * Gets description for soft skills
 */
function getSkillDescription(skill) {
  const descriptions = {
    'leadership': 'Team leadership and project management',
    'communication': 'Excellent written and verbal communication',
    'teamwork': 'Collaborative team environment experience',
    'problem-solving': 'Analytical thinking and creative solutions',
    'time-management': 'Efficient prioritization and deadline management'
  }

  return descriptions[skill.toLowerCase()] || `Strong ${skill} capabilities`
}

/**
 * Expands education section with more details
 */
function expandEducationSection(education) {
  if (!Array.isArray(education)) return education

  return education.map(edu => ({
    ...edu,
    details: {
      relevantCoursework: [
        'Advanced Programming Concepts',
        'Database Management Systems',
        'Software Engineering Principles',
        'Computer Networks and Security'
      ],
      achievements: [
        'Dean\'s List (if applicable)',
        'Relevant academic projects',
        'Technology club participation'
      ],
      gpa: edu.gpa || 'Available upon request'
    }
  }))
}

/**
 * Estimates if resume needs expansion
 */
export function shouldExpand(resumeData) {
  if (!resumeData) return false

  const checks = {
    hasMinimalExperience: !resumeData.experience || resumeData.experience.length < 3,
    hasShortBullets: resumeData.experience?.some(exp =>
      !exp.responsibilities || exp.responsibilities.length < 3
    ),
    missingOptionalSections: !resumeData.languages && !resumeData.interests && !resumeData.volunteer,
    shortSummary: !resumeData.summary || resumeData.summary.length < 100
  }

  return Object.values(checks).some(check => check)
}

export default {
  expandToTwoPage,
  shouldExpand
}