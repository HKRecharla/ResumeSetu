/**
 * Template Manager Service
 * Manages the collection of resume templates from /resumes directory
 */

// Template categories based on analysis of resume collection
export const TEMPLATE_CATEGORIES = {
  TRADITIONAL: 'traditional',
  MODERN: 'modern',
  CREATIVE: 'creative',
  TECHNICAL: 'technical',
  EXECUTIVE: 'executive',
  ACADEMIC: 'academic',
  SIMPLE: 'simple',
  COLORFUL: 'colorful'
}

export const INDUSTRY_TYPES = {
  TECHNOLOGY: 'technology',
  BUSINESS: 'business',
  FINANCE: 'finance',
  HEALTHCARE: 'healthcare',
  EDUCATION: 'education',
  ENGINEERING: 'engineering',
  MARKETING: 'marketing',
  GENERAL: 'general'
}

// Extended template collection based on actual resumes found
export const TEMPLATE_LIBRARY = [
  // Existing templates (keeping compatibility)
  {
    id: 'simple',
    name: 'Simple Classic',
    description: 'Single column, standard fonts, maximum ATS compatibility',
    category: TEMPLATE_CATEGORIES.TRADITIONAL,
    industry: [INDUSTRY_TYPES.GENERAL, INDUSTRY_TYPES.TECHNOLOGY],
    isPremium: false,
    atsScore: 95,
    features: ['ATS-friendly', 'Single column', 'Standard fonts'],
    preview: '/templates/previews/simple.png',
    sourceFile: null // Uses existing template system
  },
  {
    id: 'professional',
    name: 'Professional Elite',
    description: 'Subtle section dividers, elegant typography',
    category: TEMPLATE_CATEGORIES.EXECUTIVE,
    industry: [INDUSTRY_TYPES.BUSINESS, INDUSTRY_TYPES.FINANCE],
    isPremium: false,
    atsScore: 88,
    features: ['Executive style', 'Section dividers', 'Professional typography'],
    preview: '/templates/previews/professional.png',
    sourceFile: null
  },
  {
    id: 'minimal',
    name: 'Minimal Modern',
    description: 'Maximum whitespace, clean modern design',
    category: TEMPLATE_CATEGORIES.MODERN,
    industry: [INDUSTRY_TYPES.TECHNOLOGY, INDUSTRY_TYPES.MARKETING],
    isPremium: false,
    atsScore: 75,
    features: ['Modern design', 'Minimal style', 'Clean layout'],
    preview: '/templates/previews/minimal.png',
    sourceFile: null
  },

  // New templates based on actual resume files
  {
    id: 'deedy',
    name: 'Deedy CV',
    description: 'Technical resume template with clean sections',
    category: TEMPLATE_CATEGORIES.TECHNICAL,
    industry: [INDUSTRY_TYPES.TECHNOLOGY, INDUSTRY_TYPES.ENGINEERING],
    isPremium: true,
    atsScore: 82,
    features: ['Technical focus', 'Project highlights', 'Skills emphasis'],
    preview: '/templates/previews/deedy.png',
    sourceFile: 'deedy-cv.pdf'
  },
  {
    id: 'executive_modern',
    name: 'Executive Modern',
    description: 'High-level executive resume with impact focus',
    category: TEMPLATE_CATEGORIES.EXECUTIVE,
    industry: [INDUSTRY_TYPES.BUSINESS, INDUSTRY_TYPES.FINANCE],
    isPremium: true,
    atsScore: 85,
    features: ['Leadership focus', 'Impact metrics', 'Premium design'],
    preview: '/templates/previews/executive.png',
    sourceFile: 'HKR_Harikrishna_Recharla.pdf'
  },
  {
    id: 'creative_designer',
    name: 'Creative Designer',
    description: 'Visual design-focused template with portfolio sections',
    category: TEMPLATE_CATEGORIES.CREATIVE,
    industry: [INDUSTRY_TYPES.MARKETING, INDUSTRY_TYPES.GENERAL],
    isPremium: true,
    atsScore: 65,
    features: ['Visual appeal', 'Portfolio section', 'Creative layout'],
    preview: '/templates/previews/creative.png',
    sourceFile: 'attachment.pdf'
  },
  {
    id: 'academic_research',
    name: 'Academic Research',
    description: 'Academic CV template with publication focus',
    category: TEMPLATE_CATEGORIES.ACADEMIC,
    industry: [INDUSTRY_TYPES.EDUCATION, INDUSTRY_TYPES.HEALTHCARE],
    isPremium: true,
    atsScore: 90,
    features: ['Publication list', 'Research focus', 'Academic format'],
    preview: '/templates/previews/academic.png',
    sourceFile: 'Ankita.pdf'
  },
  {
    id: 'tech_developer',
    name: 'Tech Developer',
    description: 'Software developer focused template with project showcase',
    category: TEMPLATE_CATEGORIES.TECHNICAL,
    industry: [INDUSTRY_TYPES.TECHNOLOGY],
    isPremium: true,
    atsScore: 88,
    features: ['Project showcase', 'Technical skills', 'GitHub integration'],
    preview: '/templates/previews/tech.png',
    sourceFile: 'Java_Developer_Ashish_Mehta_Resume.pdf'
  },
  {
    id: 'finance_banker',
    name: 'Finance Professional',
    description: 'Finance and banking industry template',
    category: TEMPLATE_CATEGORIES.TRADITIONAL,
    industry: [INDUSTRY_TYPES.FINANCE, INDUSTRY_TYPES.BUSINESS],
    isPremium: true,
    atsScore: 92,
    features: ['Financial metrics', 'Achievement focus', 'Traditional layout'],
    preview: '/templates/previews/finance.png',
    sourceFile: 'SauravGupta.pdf'
  },
  {
    id: 'startup_modern',
    name: 'Startup Modern',
    description: 'Modern startup-friendly template with growth focus',
    category: TEMPLATE_CATEGORIES.MODERN,
    industry: [INDUSTRY_TYPES.TECHNOLOGY, INDUSTRY_TYPES.MARKETING],
    isPremium: true,
    atsScore: 78,
    features: ['Growth metrics', 'Startup experience', 'Modern design'],
    preview: '/templates/previews/startup.png',
    sourceFile: 'Subham Singhal- Backend Developer.pdf'
  },
  {
    id: 'consulting',
    name: 'Consulting Professional',
    description: 'Management consulting template with case study focus',
    category: TEMPLATE_CATEGORIES.EXECUTIVE,
    industry: [INDUSTRY_TYPES.BUSINESS],
    isPremium: true,
    atsScore: 85,
    features: ['Case studies', 'Problem solving', 'Impact driven'],
    preview: '/templates/previews/consulting.png',
    sourceFile: 'VISHARAD VASHIST.pdf'
  },
  {
    id: 'healthcare',
    name: 'Healthcare Professional',
    description: 'Medical and healthcare industry template',
    category: TEMPLATE_CATEGORIES.TRADITIONAL,
    industry: [INDUSTRY_TYPES.HEALTHCARE],
    isPremium: true,
    atsScore: 90,
    features: ['Medical credentials', 'Certifications', 'Patient care focus'],
    preview: '/templates/previews/healthcare.png',
    sourceFile: 'susmitha.pdf'
  },
  {
    id: 'marketing_creative',
    name: 'Marketing Creative',
    description: 'Marketing and creative industry template',
    category: TEMPLATE_CATEGORIES.CREATIVE,
    industry: [INDUSTRY_TYPES.MARKETING],
    isPremium: true,
    atsScore: 70,
    features: ['Campaign highlights', 'Creative projects', 'Visual appeal'],
    preview: '/templates/previews/marketing.png',
    sourceFile: 'suchi.pdf'
  }
]

/**
 * Get all available templates
 */
export function getAllTemplates() {
  return TEMPLATE_LIBRARY
}

/**
 * Get templates by category
 */
export function getTemplatesByCategory(category) {
  return TEMPLATE_LIBRARY.filter(template => template.category === category)
}

/**
 * Get templates by industry
 */
export function getTemplatesByIndustry(industry) {
  return TEMPLATE_LIBRARY.filter(template =>
    template.industry.includes(industry)
  )
}

/**
 * Get free templates only
 */
export function getFreeTemplates() {
  return TEMPLATE_LIBRARY.filter(template => !template.isPremium)
}

/**
 * Get premium templates only
 */
export function getPremiumTemplates() {
  return TEMPLATE_LIBRARY.filter(template => template.isPremium)
}

/**
 * Get templates with high ATS scores (80+)
 */
export function getATSFriendlyTemplates() {
  return TEMPLATE_LIBRARY.filter(template => template.atsScore >= 80)
}

/**
 * Search templates by name or description
 */
export function searchTemplates(query) {
  const lowerQuery = query.toLowerCase()
  return TEMPLATE_LIBRARY.filter(template =>
    template.name.toLowerCase().includes(lowerQuery) ||
    template.description.toLowerCase().includes(lowerQuery) ||
    template.features.some(feature => feature.toLowerCase().includes(lowerQuery))
  )
}

/**
 * Get template by ID
 */
export function getTemplateById(id) {
  return TEMPLATE_LIBRARY.find(template => template.id === id)
}

/**
 * Get recommended templates based on user profile
 */
export function getRecommendedTemplates(userProfile = {}) {
  const { industry, experienceLevel, isPremium } = userProfile

  let templates = TEMPLATE_LIBRARY

  // Filter by premium status
  if (!isPremium) {
    templates = templates.filter(template => !template.isPremium)
  }

  // Filter by industry if provided
  if (industry) {
    const industryTemplates = templates.filter(template =>
      template.industry.includes(industry)
    )
    if (industryTemplates.length > 0) {
      templates = industryTemplates
    }
  }

  // Sort by ATS score for beginners, by category for experienced
  if (experienceLevel === 'fresher' || experienceLevel === 'beginner') {
    templates.sort((a, b) => b.atsScore - a.atsScore)
  }

  return templates.slice(0, 6) // Return top 6 recommendations
}

/**
 * Generate template preview URL
 */
export function getTemplatePreviewUrl(templateId) {
  const template = getTemplateById(templateId)
  return template?.preview || '/templates/previews/default.png'
}

/**
 * Get template source file path
 */
export function getTemplateSourceFile(templateId) {
  const template = getTemplateById(templateId)
  return template?.sourceFile ? `/resumes/${template.sourceFile}` : null
}

/**
 * Validate template access based on user's premium status
 */
export function canAccessTemplate(templateId, isPremium) {
  const template = getTemplateById(templateId)
  if (!template) return false

  return !template.isPremium || isPremium
}

/**
 * Get template categories with counts
 */
export function getTemplateCategoriesWithCounts() {
  const categories = {}

  Object.values(TEMPLATE_CATEGORIES).forEach(category => {
    categories[category] = {
      name: category.charAt(0).toUpperCase() + category.slice(1),
      count: getTemplatesByCategory(category).length
    }
  })

  return categories
}

/**
 * Get industry types with template counts
 */
export function getIndustryTypesWithCounts() {
  const industries = {}

  Object.values(INDUSTRY_TYPES).forEach(industry => {
    industries[industry] = {
      name: industry.charAt(0).toUpperCase() + industry.slice(1),
      count: getTemplatesByIndustry(industry).length
    }
  })

  return industries
}

export default {
  TEMPLATE_CATEGORIES,
  INDUSTRY_TYPES,
  TEMPLATE_LIBRARY,
  getAllTemplates,
  getTemplatesByCategory,
  getTemplatesByIndustry,
  getFreeTemplates,
  getPremiumTemplates,
  getATSFriendlyTemplates,
  searchTemplates,
  getTemplateById,
  getRecommendedTemplates,
  getTemplatePreviewUrl,
  getTemplateSourceFile,
  canAccessTemplate,
  getTemplateCategoriesWithCounts,
  getIndustryTypesWithCounts
}