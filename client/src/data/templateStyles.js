/**
 * Template Styles for Resume Preview
 * Each template is different spacing/font treatment, same layout
 */

export const TEMPLATE_TYPES = {
  SIMPLE: 'simple',
  PROFESSIONAL: 'professional',
  MINIMAL: 'minimal'
}

export const templateStyles = {
  [TEMPLATE_TYPES.SIMPLE]: {
    name: 'Simple',
    description: 'Single column, standard fonts, maximum ATS compatibility',
    styles: {
      container: 'bg-white p-8 shadow-sm max-w-[21cm] mx-auto font-sans',
      header: {
        name: 'text-2xl font-bold text-gray-900 mb-1',
        contact: 'text-sm text-gray-600 space-y-0.5',
        divider: 'border-t border-gray-300 mt-4 mb-6'
      },
      section: {
        title: 'text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide',
        content: 'mb-6 text-gray-700',
        spacing: 'mb-6'
      },
      summary: 'text-sm leading-relaxed text-gray-700',
      education: {
        degree: 'font-semibold text-gray-900',
        institution: 'text-gray-700',
        details: 'text-sm text-gray-600 flex justify-between'
      },
      experience: {
        title: 'font-semibold text-gray-900',
        duration: 'text-sm text-gray-600',
        bullets: 'list-disc list-inside text-sm text-gray-700 mt-2 space-y-1'
      },
      skills: 'text-sm text-gray-700 leading-relaxed',
      additional: 'text-sm text-gray-700'
    }
  },

  [TEMPLATE_TYPES.PROFESSIONAL]: {
    name: 'Professional',
    description: 'Subtle section dividers, slightly larger header',
    styles: {
      container: 'bg-white p-10 shadow-lg max-w-[21cm] mx-auto font-serif',
      header: {
        name: 'text-3xl font-bold text-gray-900 mb-2',
        contact: 'text-base text-gray-600 space-y-1',
        divider: 'border-t-2 border-blue-600 mt-6 mb-8'
      },
      section: {
        title: 'text-xl font-bold text-blue-900 mb-4 pb-1 border-b border-gray-200',
        content: 'mb-8 text-gray-700',
        spacing: 'mb-8'
      },
      summary: 'text-base leading-relaxed text-gray-700 font-light',
      education: {
        degree: 'font-bold text-gray-900 text-lg',
        institution: 'text-gray-700 font-medium',
        details: 'text-base text-gray-600 flex justify-between mt-1'
      },
      experience: {
        title: 'font-bold text-gray-900 text-lg',
        duration: 'text-base text-gray-600 font-medium',
        bullets: 'list-disc list-inside text-base text-gray-700 mt-3 space-y-2 pl-4'
      },
      skills: 'text-base text-gray-700 leading-relaxed',
      additional: 'text-base text-gray-700'
    }
  },

  [TEMPLATE_TYPES.MINIMAL]: {
    name: 'Minimal',
    description: 'Maximum whitespace, modern feel',
    styles: {
      container: 'bg-white p-12 max-w-[21cm] mx-auto font-light',
      header: {
        name: 'text-4xl font-thin text-gray-900 mb-4',
        contact: 'text-lg text-gray-500 space-y-2 font-light',
        divider: 'mt-8 mb-12'
      },
      section: {
        title: 'text-2xl font-light text-gray-900 mb-6 tracking-wider',
        content: 'mb-12 text-gray-600',
        spacing: 'mb-12'
      },
      summary: 'text-lg leading-loose text-gray-600 font-light',
      education: {
        degree: 'font-normal text-gray-900 text-xl',
        institution: 'text-gray-600 font-light text-lg',
        details: 'text-lg text-gray-500 flex justify-between mt-2'
      },
      experience: {
        title: 'font-normal text-gray-900 text-xl',
        duration: 'text-lg text-gray-500 font-light',
        bullets: 'list-none text-lg text-gray-600 mt-4 space-y-3 font-light'
      },
      skills: 'text-lg text-gray-600 leading-loose font-light',
      additional: 'text-lg text-gray-600 font-light'
    }
  }
}

/**
 * Get styles for a specific template
 */
export function getTemplateStyles(templateType) {
  return templateStyles[templateType] || templateStyles[TEMPLATE_TYPES.SIMPLE]
}

/**
 * Get all available templates for selector (Legacy function - kept for compatibility)
 */
export function getAvailableTemplates() {
  return Object.entries(templateStyles).map(([key, template]) => ({
    id: key,
    name: template.name,
    description: template.description
  }))
}

/**
 * Enhanced function that integrates with new template manager
 */
export function getAllAvailableTemplates() {
  // Import the new template manager if available
  try {
    const templateManager = require('../services/templateManager')
    return templateManager.getAllTemplates()
  } catch (error) {
    // Fallback to legacy templates
    return getAvailableTemplates()
  }
}

export default {
  TEMPLATE_TYPES,
  templateStyles,
  getTemplateStyles,
  getAvailableTemplates
}