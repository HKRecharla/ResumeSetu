/**
 * Template Style Engine
 * Handles dynamic styling and layout for different template types
 */

import { getTemplateById, TEMPLATE_CATEGORIES } from './templateManager'
import { getTemplateStyles } from '../data/templateStyles'

/**
 * Enhanced template styles for new templates
 */
const ENHANCED_TEMPLATE_STYLES = {
  deedy: {
    container: 'bg-white p-8 max-w-[21cm] mx-auto font-mono text-sm',
    header: {
      name: 'text-3xl font-bold text-blue-600 mb-2 tracking-tight',
      contact: 'text-base text-gray-700 space-y-1 border-b-2 border-blue-600 pb-3',
      divider: 'mt-4 mb-6'
    },
    section: {
      title: 'text-lg font-bold text-blue-800 mb-3 uppercase tracking-wider border-b border-blue-200 pb-1',
      content: 'mb-6 text-gray-800',
      spacing: 'mb-6'
    },
    summary: 'text-base leading-relaxed text-gray-800 bg-blue-50 p-4 rounded',
    education: {
      degree: 'font-bold text-gray-900 text-lg',
      institution: 'text-blue-600 font-medium',
      details: 'text-base text-gray-700 flex justify-between mt-1 font-mono'
    },
    experience: {
      title: 'font-bold text-gray-900 text-lg',
      company: 'text-blue-600 font-medium',
      duration: 'text-base text-gray-600 font-mono',
      bullets: 'list-disc list-inside text-base text-gray-800 mt-3 space-y-2 pl-4'
    },
    skills: 'text-base text-gray-800 leading-relaxed bg-gray-50 p-3 rounded',
    additional: 'text-base text-gray-800'
  },

  executive_modern: {
    container: 'bg-white p-12 max-w-[21cm] mx-auto font-serif',
    header: {
      name: 'text-4xl font-bold text-gray-900 mb-3 tracking-tight',
      contact: 'text-lg text-gray-600 space-y-2 border-b-4 border-indigo-600 pb-4',
      divider: 'mt-6 mb-8'
    },
    section: {
      title: 'text-xl font-bold text-indigo-900 mb-4 uppercase tracking-widest',
      content: 'mb-8 text-gray-700',
      spacing: 'mb-8'
    },
    summary: 'text-lg leading-relaxed text-gray-700 font-light italic bg-indigo-50 p-6 rounded-lg',
    education: {
      degree: 'font-bold text-gray-900 text-xl',
      institution: 'text-indigo-600 font-medium text-lg',
      details: 'text-lg text-gray-600 flex justify-between mt-2'
    },
    experience: {
      title: 'font-bold text-gray-900 text-xl',
      company: 'text-indigo-600 font-medium text-lg',
      duration: 'text-lg text-gray-600 font-medium',
      bullets: 'list-none text-lg text-gray-700 mt-4 space-y-3 pl-6 border-l-4 border-indigo-200'
    },
    skills: 'text-lg text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg',
    additional: 'text-lg text-gray-700'
  },

  creative_designer: {
    container: 'bg-gradient-to-br from-purple-50 to-pink-50 p-10 max-w-[21cm] mx-auto font-sans',
    header: {
      name: 'text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3',
      contact: 'text-base text-gray-700 space-y-1 bg-white p-4 rounded-lg shadow-md',
      divider: 'mt-6 mb-8'
    },
    section: {
      title: 'text-xl font-bold text-purple-800 mb-4 relative before:absolute before:left-0 before:top-0 before:w-1 before:h-full before:bg-gradient-to-b before:from-purple-600 before:to-pink-600 pl-4',
      content: 'mb-8 text-gray-700',
      spacing: 'mb-8'
    },
    summary: 'text-base leading-relaxed text-gray-700 bg-white p-6 rounded-lg shadow-md',
    education: {
      degree: 'font-bold text-gray-900 text-lg',
      institution: 'text-purple-600 font-medium',
      details: 'text-base text-gray-600 flex justify-between mt-1'
    },
    experience: {
      title: 'font-bold text-gray-900 text-lg',
      company: 'text-purple-600 font-medium',
      duration: 'text-base text-gray-600',
      bullets: 'list-none text-base text-gray-700 mt-3 space-y-2 bg-white p-4 rounded-lg shadow-sm'
    },
    skills: 'text-base text-gray-700 leading-relaxed bg-white p-4 rounded-lg shadow-md',
    additional: 'text-base text-gray-700 bg-white p-4 rounded-lg shadow-md'
  },

  tech_developer: {
    container: 'bg-gray-900 text-green-400 p-8 max-w-[21cm] mx-auto font-mono',
    header: {
      name: 'text-3xl font-bold text-green-400 mb-2 font-mono tracking-wider',
      contact: 'text-sm text-green-300 space-y-1 border border-green-500 p-3 rounded bg-gray-800',
      divider: 'mt-4 mb-6 border-t border-green-500'
    },
    section: {
      title: 'text-lg font-bold text-green-400 mb-3 uppercase tracking-wider border-l-4 border-green-500 pl-3 bg-gray-800 py-2',
      content: 'mb-6 text-green-100',
      spacing: 'mb-6'
    },
    summary: 'text-sm leading-relaxed text-green-200 bg-gray-800 p-4 rounded border border-green-500',
    education: {
      degree: 'font-bold text-green-400 text-base',
      institution: 'text-green-300',
      details: 'text-sm text-green-200 flex justify-between mt-1 font-mono'
    },
    experience: {
      title: 'font-bold text-green-400 text-base',
      company: 'text-green-300',
      duration: 'text-sm text-green-200 font-mono',
      bullets: 'list-none text-sm text-green-100 mt-3 space-y-2 bg-gray-800 p-3 rounded border-l-4 border-green-500'
    },
    skills: 'text-sm text-green-200 leading-relaxed bg-gray-800 p-3 rounded border border-green-500',
    additional: 'text-sm text-green-200 bg-gray-800 p-3 rounded border border-green-500'
  },

  academic_research: {
    container: 'bg-white p-10 max-w-[21cm] mx-auto font-serif leading-relaxed',
    header: {
      name: 'text-3xl font-bold text-gray-900 mb-2 text-center',
      contact: 'text-base text-gray-600 space-y-1 text-center border-b border-gray-300 pb-4',
      divider: 'mt-6 mb-8'
    },
    section: {
      title: 'text-lg font-bold text-gray-900 mb-4 text-center uppercase tracking-wide',
      content: 'mb-8 text-gray-700',
      spacing: 'mb-8'
    },
    summary: 'text-base leading-loose text-gray-700 text-justify',
    education: {
      degree: 'font-bold text-gray-900 text-lg',
      institution: 'text-gray-700 italic',
      details: 'text-base text-gray-600 mt-1'
    },
    experience: {
      title: 'font-bold text-gray-900 text-lg',
      company: 'text-gray-700 italic',
      duration: 'text-base text-gray-600',
      bullets: 'list-none text-base text-gray-700 mt-3 space-y-2 text-justify'
    },
    skills: 'text-base text-gray-700 leading-loose text-justify',
    additional: 'text-base text-gray-700 text-justify'
  },

  startup_modern: {
    container: 'bg-white p-8 max-w-[21cm] mx-auto font-sans',
    header: {
      name: 'text-3xl font-bold text-blue-600 mb-2',
      contact: 'text-base text-gray-600 space-y-1 bg-blue-50 p-4 rounded-lg',
      divider: 'mt-4 mb-6'
    },
    section: {
      title: 'text-lg font-bold text-blue-700 mb-3 flex items-center before:w-2 before:h-2 before:bg-blue-600 before:rounded-full before:mr-3',
      content: 'mb-6 text-gray-700',
      spacing: 'mb-6'
    },
    summary: 'text-base leading-relaxed text-gray-700 border-l-4 border-blue-600 pl-4 bg-blue-50 p-4 rounded-r-lg',
    education: {
      degree: 'font-bold text-gray-900 text-lg',
      institution: 'text-blue-600 font-medium',
      details: 'text-base text-gray-600 flex justify-between mt-1'
    },
    experience: {
      title: 'font-bold text-gray-900 text-lg',
      company: 'text-blue-600 font-medium',
      duration: 'text-base text-gray-600',
      bullets: 'list-disc list-inside text-base text-gray-700 mt-3 space-y-2 marker:text-blue-600'
    },
    skills: 'text-base text-gray-700 leading-relaxed',
    additional: 'text-base text-gray-700'
  }
}

/**
 * Get enhanced styles for a template
 */
export function getEnhancedTemplateStyles(templateId) {
  // First check if we have enhanced styles
  if (ENHANCED_TEMPLATE_STYLES[templateId]) {
    return ENHANCED_TEMPLATE_STYLES[templateId]
  }

  // Fallback to legacy template styles
  return getTemplateStyles(templateId)
}

/**
 * Get template configuration including both styles and metadata
 */
export function getTemplateConfiguration(templateId) {
  const templateData = getTemplateById(templateId)
  const styles = getEnhancedTemplateStyles(templateId)

  return {
    ...templateData,
    styles,
    layout: getTemplateLayout(templateId),
    colors: getTemplateColors(templateId),
    fonts: getTemplateFonts(templateId)
  }
}

/**
 * Get layout configuration for template
 */
function getTemplateLayout(templateId) {
  const template = getTemplateById(templateId)

  switch (template?.category) {
    case TEMPLATE_CATEGORIES.CREATIVE:
      return {
        columns: 1,
        spacing: 'loose',
        alignment: 'left',
        headerStyle: 'centered'
      }
    case TEMPLATE_CATEGORIES.TECHNICAL:
      return {
        columns: 1,
        spacing: 'compact',
        alignment: 'left',
        headerStyle: 'left-aligned'
      }
    case TEMPLATE_CATEGORIES.EXECUTIVE:
      return {
        columns: 1,
        spacing: 'generous',
        alignment: 'justified',
        headerStyle: 'centered'
      }
    case TEMPLATE_CATEGORIES.ACADEMIC:
      return {
        columns: 1,
        spacing: 'standard',
        alignment: 'justified',
        headerStyle: 'centered'
      }
    default:
      return {
        columns: 1,
        spacing: 'standard',
        alignment: 'left',
        headerStyle: 'left-aligned'
      }
  }
}

/**
 * Get color scheme for template
 */
function getTemplateColors(templateId) {
  switch (templateId) {
    case 'deedy':
      return {
        primary: '#2563eb', // blue-600
        secondary: '#1d4ed8', // blue-700
        accent: '#3b82f6', // blue-500
        text: '#1f2937', // gray-800
        muted: '#6b7280' // gray-500
      }
    case 'executive_modern':
      return {
        primary: '#4f46e5', // indigo-600
        secondary: '#4338ca', // indigo-700
        accent: '#6366f1', // indigo-500
        text: '#111827', // gray-900
        muted: '#6b7280' // gray-500
      }
    case 'creative_designer':
      return {
        primary: '#9333ea', // purple-600
        secondary: '#ec4899', // pink-500
        accent: '#a855f7', // purple-500
        text: '#111827', // gray-900
        muted: '#6b7280' // gray-500
      }
    case 'tech_developer':
      return {
        primary: '#10b981', // green-500
        secondary: '#059669', // green-600
        accent: '#34d399', // green-400
        text: '#10b981', // green-500
        muted: '#6ee7b7' // green-300
      }
    case 'startup_modern':
      return {
        primary: '#2563eb', // blue-600
        secondary: '#1d4ed8', // blue-700
        accent: '#3b82f6', // blue-500
        text: '#1f2937', // gray-800
        muted: '#6b7280' // gray-500
      }
    default:
      return {
        primary: '#374151', // gray-700
        secondary: '#1f2937', // gray-800
        accent: '#4b5563', // gray-600
        text: '#111827', // gray-900
        muted: '#6b7280' // gray-500
      }
  }
}

/**
 * Get font configuration for template
 */
function getTemplateFonts(templateId) {
  switch (templateId) {
    case 'deedy':
    case 'tech_developer':
      return {
        primary: 'Monaco, "Courier New", monospace',
        secondary: 'Monaco, "Courier New", monospace',
        size: {
          name: '24px',
          section: '16px',
          content: '14px',
          small: '12px'
        }
      }
    case 'executive_modern':
    case 'academic_research':
      return {
        primary: 'Georgia, "Times New Roman", serif',
        secondary: 'Georgia, "Times New Roman", serif',
        size: {
          name: '32px',
          section: '18px',
          content: '16px',
          small: '14px'
        }
      }
    case 'creative_designer':
      return {
        primary: '"Helvetica Neue", Arial, sans-serif',
        secondary: '"Helvetica Neue", Arial, sans-serif',
        size: {
          name: '36px',
          section: '20px',
          content: '16px',
          small: '14px'
        }
      }
    default:
      return {
        primary: 'Arial, sans-serif',
        secondary: 'Arial, sans-serif',
        size: {
          name: '24px',
          section: '16px',
          content: '14px',
          small: '12px'
        }
      }
  }
}

/**
 * Apply template-specific formatting to resume data
 */
export function formatResumeForTemplate(resumeData, templateId) {
  const config = getTemplateConfiguration(templateId)

  return {
    ...resumeData,
    _templateConfig: config,
    _formatted: {
      // Add template-specific formatting
      summary: formatSummaryForTemplate(resumeData.summary, config),
      experience: formatExperienceForTemplate(resumeData.experience, config),
      education: formatEducationForTemplate(resumeData.education, config),
      skills: formatSkillsForTemplate(resumeData.skills, config)
    }
  }
}

/**
 * Format summary section for specific template
 */
function formatSummaryForTemplate(summary, config) {
  if (!summary) return summary

  switch (config.category) {
    case TEMPLATE_CATEGORIES.EXECUTIVE:
      // Add impact-focused formatting
      return summary.replace(/\b(\d+%|\$[\d,]+|[\d,]+)\b/g, '<strong>$1</strong>')
    case TEMPLATE_CATEGORIES.TECHNICAL:
      // Highlight technical terms
      const techTerms = ['JavaScript', 'Python', 'React', 'Node.js', 'AWS', 'Docker', 'Kubernetes']
      let formatted = summary
      techTerms.forEach(term => {
        formatted = formatted.replace(new RegExp(`\\b${term}\\b`, 'g'), `<code>${term}</code>`)
      })
      return formatted
    default:
      return summary
  }
}

/**
 * Format experience section for specific template
 */
function formatExperienceForTemplate(experience, config) {
  if (!experience || !Array.isArray(experience)) return experience

  return experience.map(exp => ({
    ...exp,
    bullets: exp.bullets?.map(bullet => {
      switch (config.category) {
        case TEMPLATE_CATEGORIES.EXECUTIVE:
          // Emphasize metrics and achievements
          return bullet.replace(/\b(\d+%|\$[\d,]+|[\d,]+ *(users|customers|clients|sales|revenue))\b/gi, '<strong>$1</strong>')
        case TEMPLATE_CATEGORIES.TECHNICAL:
          // Highlight technical achievements
          return bullet.replace(/\b(built|developed|implemented|optimized|reduced|increased|improved)\b/gi, '<em>$1</em>')
        default:
          return bullet
      }
    })
  }))
}

/**
 * Format education section for specific template
 */
function formatEducationForTemplate(education, config) {
  if (!education) return education

  // Academic templates might want to show more details
  if (config.category === TEMPLATE_CATEGORIES.ACADEMIC) {
    return {
      ...education,
      showGPA: true,
      showCoursework: true,
      showHonors: true
    }
  }

  return education
}

/**
 * Format skills section for specific template
 */
function formatSkillsForTemplate(skills, config) {
  if (!skills || !Array.isArray(skills)) return skills

  switch (config.category) {
    case TEMPLATE_CATEGORIES.TECHNICAL:
      // Group technical skills by category
      return {
        programming: skills.filter(skill =>
          ['JavaScript', 'Python', 'Java', 'C++', 'React', 'Vue', 'Angular'].some(tech =>
            skill.toLowerCase().includes(tech.toLowerCase())
          )
        ),
        tools: skills.filter(skill =>
          ['Docker', 'Kubernetes', 'AWS', 'Git', 'Jenkins'].some(tool =>
            skill.toLowerCase().includes(tool.toLowerCase())
          )
        ),
        other: skills.filter(skill =>
          !['JavaScript', 'Python', 'Java', 'C++', 'React', 'Vue', 'Angular', 'Docker', 'Kubernetes', 'AWS', 'Git', 'Jenkins'].some(tech =>
            skill.toLowerCase().includes(tech.toLowerCase())
          )
        )
      }
    default:
      return skills
  }
}

export default {
  getEnhancedTemplateStyles,
  getTemplateConfiguration,
  formatResumeForTemplate,
  ENHANCED_TEMPLATE_STYLES
}