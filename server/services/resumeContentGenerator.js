/**
 * Resume Content Generator
 * Converts user selections into professional resume text
 */

// Professional bullet point templates for all skills and responsibilities
const BULLET_TEMPLATES = {
  // Technical Skills
  'ms_office': 'Proficient in Microsoft Office Suite (Word, Excel, PowerPoint)',
  'basic_computer': 'Strong computer literacy and digital skills',
  'internet_email': 'Proficient in internet navigation and email communication',
  'data_entry': 'Accurate data entry and record management skills',
  'excel_advanced': 'Advanced Excel skills including formulas and data analysis',
  'typing_english': 'Fast and accurate English typing skills',
  'typing_hindi': 'Proficient in Hindi typing',
  'tally': 'Experience with Tally accounting software',
  'autocad': 'Proficient in AutoCAD for technical drawing',
  'photoshop': 'Adobe Photoshop skills for image editing',
  'html_css': 'Basic web development skills in HTML and CSS',
  'python_basic': 'Foundational Python programming knowledge',
  'sql_basic': 'Basic database querying skills with SQL',
  'google_workspace': 'Proficient in Google Workspace tools (Docs, Sheets, Drive)',

  // Soft Skills
  'communication': 'Strong verbal and written communication skills',
  'teamwork': 'Effective team collaboration and cooperation',
  'time_management': 'Excellent time management and organizational skills',
  'problem_solving': 'Analytical thinking and problem-solving abilities',
  'customer_service': 'Customer-focused with excellent service skills',
  'leadership': 'Leadership capabilities with team motivation skills',
  'adaptability': 'Quick learner who adapts well to new environments',
  'attention_detail': 'Meticulous attention to detail and accuracy',
  'critical_thinking': 'Strong critical thinking and decision-making skills',
  'presentation': 'Confident presentation and public speaking abilities',
  'multitasking': 'Ability to handle multiple tasks efficiently',
  'work_pressure': 'Performs well under pressure and tight deadlines',

  // Domain Skills - Commerce
  'accounting': 'Sound knowledge of accounting principles and practices',
  'gst_filing': 'Experience with GST filing and compliance',
  'banking_basics': 'Understanding of banking operations and procedures',
  'financial_analysis': 'Basic financial analysis and reporting skills',
  'bookkeeping': 'Accurate bookkeeping and ledger maintenance',

  // Domain Skills - Engineering
  'technical_drawing': 'Proficient in technical drawing and documentation',
  'quality_check': 'Quality control and inspection experience',
  'machine_operation': 'Experience in machine operation and maintenance',
  'project_management': 'Project planning and execution skills',
  'safety_protocols': 'Knowledge of workplace safety standards',

  // Domain Skills - Science
  'lab_skills': 'Hands-on laboratory experience and techniques',
  'data_analysis': 'Scientific data analysis and interpretation',
  'research': 'Research methodology and documentation',
  'report_writing': 'Technical and scientific report writing',

  // Domain Skills - Arts
  'content_writing': 'Creative content writing and copywriting',
  'research_docs': 'Research skills and documentation',
  'editing': 'Editing and proofreading expertise',
  'social_media': 'Social media management and content creation',

  // General Domain Skills
  'filing': 'Organized filing and documentation skills',
  'inventory': 'Inventory tracking and management',
  'scheduling': 'Appointment scheduling and calendar management',
  'reception': 'Front desk and visitor management experience',

  // Experience Responsibilities
  'assisted_team': 'Assisted team members with daily tasks and project deliverables',
  'completed_tasks': 'Successfully completed assigned tasks within deadlines',
  'learned_tools': 'Quickly learned and adapted to new tools and technologies',
  'customer_queries': 'Handled customer queries and provided timely resolutions',
  'prepared_reports': 'Prepared detailed reports and documentation',
  'worked_independently': 'Demonstrated ability to work independently with minimal supervision',
  'coordinated': 'Coordinated effectively with cross-functional teams',
  'quality_check_exp': 'Performed quality checks to ensure standards compliance'
}

// Educational qualification templates
const EDUCATION_TEMPLATES = {
  '10th': 'Secondary School Certificate (SSC)',
  '12th': 'Higher Secondary Certificate (HSC)',
  'diploma': 'Diploma',
  'iti': 'ITI Certification',
  'graduate': 'Bachelor\'s Degree',
  'postgraduate': 'Master\'s Degree',
  'phd': 'PhD'
}

/**
 * Generate professional summary based on user data
 * @param {Object} userData - Contains education, skills, experience data
 * @returns {string} 2-3 line professional summary
 */
export function generateProfessionalSummary(userData) {
  const { education = {}, skills = {}, experience = {} } = userData

  let summary = []

  // Opening based on education
  if (education.qualification && education.stream) {
    const qualText = EDUCATION_TEMPLATES[education.qualification] || education.qualification
    let openingLine = `Motivated ${qualText} graduate`

    if (education.stream && education.stream !== 'general') {
      // Format stream name properly
      const streamFormatted = education.stream
        .replace(/_/g, ' ')
        .replace(/\b\w/g, l => l.toUpperCase())
      openingLine += ` in ${streamFormatted}`
    }

    summary.push(openingLine)
  } else {
    summary.push('Motivated fresh graduate')
  }

  // Skills highlight
  const allSkills = Object.values(skills).flat()
  if (allSkills.length > 0) {
    const skillCategories = []

    if (skills.technical && skills.technical.length > 0) {
      const mainTechSkill = skills.technical[0] // Take first as primary
      const techTemplate = BULLET_TEMPLATES[mainTechSkill]
      if (techTemplate) {
        skillCategories.push(techTemplate.toLowerCase())
      }
    }

    if (skills.soft && skills.soft.length > 0) {
      skillCategories.push('strong communication and teamwork abilities')
    }

    if (skillCategories.length > 0) {
      summary[0] += ` with ${skillCategories.join(' and ')}.`
    } else {
      summary[0] += '.'
    }
  } else {
    summary[0] += '.'
  }

  // Experience mention
  if (experience.hasExperience) {
    summary.push('Quick learner with hands-on experience through internships and projects.')
  } else {
    summary.push('Quick learner eager to apply academic knowledge in practical settings.')
  }

  // Closing statement
  summary.push('Seeking entry-level opportunities to contribute to organizational growth while developing professional expertise.')

  return summary.join(' ')
}

/**
 * Generate formatted skill bullets grouped by category
 * @param {Object} selectedSkills - Object with technical, soft, domain arrays
 * @returns {string} Formatted skill string
 */
export function generateSkillBullets(selectedSkills) {
  const { technical = [], soft = [], domain = [] } = selectedSkills
  const sections = []

  // Technical Skills
  if (technical.length > 0) {
    const techBullets = technical
      .map(skillId => BULLET_TEMPLATES[skillId])
      .filter(Boolean)
      .slice(0, 4) // Limit to 4 for readability

    if (techBullets.length > 0) {
      sections.push(`Technical: ${techBullets.join(', ')}`)
    }
  }

  // Soft Skills
  if (soft.length > 0) {
    const softBullets = soft
      .map(skillId => BULLET_TEMPLATES[skillId])
      .filter(Boolean)
      .slice(0, 4)

    if (softBullets.length > 0) {
      sections.push(`Core Competencies: ${softBullets.join(', ')}`)
    }
  }

  // Domain Skills
  if (domain.length > 0) {
    const domainBullets = domain
      .map(skillId => BULLET_TEMPLATES[skillId])
      .filter(Boolean)
      .slice(0, 3)

    if (domainBullets.length > 0) {
      sections.push(`Domain Skills: ${domainBullets.join(', ')}`)
    }
  }

  return sections.join(' | ')
}

/**
 * Generate professional experience bullet points
 * @param {Object} experienceData - Contains title, duration, responsibilities
 * @returns {Array} Array of professional bullet points
 */
export function generateExperienceBullets(experienceData) {
  const { title, duration, responsibilities = [] } = experienceData

  if (!title || !duration) {
    return []
  }

  const bullets = []

  // Opening bullet with title and duration
  const durationText = duration.replace('_', ' ')
  bullets.push(`Completed ${durationText} ${title.toLowerCase()} gaining hands-on experience`)

  // Add responsibility bullets
  const respBullets = responsibilities
    .map(respId => BULLET_TEMPLATES[respId])
    .filter(Boolean)
    .slice(0, 3) // Limit to 3 additional bullets

  bullets.push(...respBullets)

  // Add skills development bullet if applicable
  if (responsibilities.includes('learned_tools')) {
    bullets.push('Developed proficiency in industry-standard tools and processes')
  } else if (respBullets.length < 2) {
    // Add generic learning bullet if few responsibilities selected
    bullets.push('Enhanced practical skills and professional work habits')
  }

  return bullets.slice(0, 4) // Maximum 4 bullets total
}

/**
 * Format education section cleanly
 * @param {Object} educationData - Contains qualification, stream, institution, year, score
 * @returns {Object} Formatted education object
 */
export function generateEducationSection(educationData) {
  const { qualification, stream, institution, year, score } = educationData

  if (!qualification || !institution) {
    return null
  }

  // Format degree with stream
  let degreeTitle = EDUCATION_TEMPLATES[qualification] || qualification

  if (stream && stream !== 'general') {
    // Clean up stream name
    const streamFormatted = stream
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase())

    degreeTitle += ` - ${streamFormatted}`
  }

  // Format score
  let formattedScore = ''
  if (score) {
    const scoreNum = parseFloat(score)
    if (scoreNum <= 10) {
      formattedScore = `${score} CGPA`
    } else {
      formattedScore = `${score}%`
    }
  }

  return {
    degree: degreeTitle,
    institution: institution,
    year: year || '',
    score: formattedScore
  }
}

/**
 * Generate complete resume content from user data
 * @param {Object} userData - Complete user form data
 * @returns {Object} Structured resume content
 */
export function generateCompleteResumeContent(userData) {
  const { personal = {}, education = {}, skills = {}, experience = {}, additional = {} } = userData

  return {
    summary: generateProfessionalSummary(userData),
    education: generateEducationSection(education),
    skills: generateSkillBullets(skills),
    experience: experience.hasExperience ? generateExperienceBullets(experience) : null,
    languages: additional.languages || [],
    interests: additional.hobbies || [],
    personal: {
      name: personal.name || '',
      email: personal.email || '',
      phone: personal.phone || '',
      city: personal.city || '',
      linkedin: personal.linkedin || null
    }
  }
}

/**
 * Validate that generated content meets quality standards
 * @param {Object} resumeContent - Generated resume content
 * @returns {Object} Validation result with issues
 */
export function validateResumeContent(resumeContent) {
  const issues = []

  // Check summary length (should be 50-150 words)
  if (resumeContent.summary) {
    const wordCount = resumeContent.summary.split(' ').length
    if (wordCount < 20) {
      issues.push('Summary too short - add more details')
    } else if (wordCount > 150) {
      issues.push('Summary too long - be more concise')
    }
  }

  // Check required fields
  if (!resumeContent.personal.name) issues.push('Name is required')
  if (!resumeContent.personal.email) issues.push('Email is required')
  if (!resumeContent.education) issues.push('Education details are required')

  return {
    isValid: issues.length === 0,
    issues
  }
}

export default {
  generateProfessionalSummary,
  generateSkillBullets,
  generateExperienceBullets,
  generateEducationSection,
  generateCompleteResumeContent,
  validateResumeContent,
  BULLET_TEMPLATES
}