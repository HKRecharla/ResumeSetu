import { pdf } from '@react-pdf/renderer'
import PDFDocument from '../components/pdf/PDFDocument'
import { getTemplateById, canAccessTemplate } from './templateManager'
import { formatResumeForTemplate } from './templateStyleEngine'
import { generateAndDownloadPDF } from './pdfGenerator'

/**
 * Enhanced PDF Generator with template support
 * @param {Object} resumeData - The final resume data from ResumeContext
 * @param {string} templateId - Template ID from template manager
 * @param {boolean} isPaid - Whether user has paid subscription
 * @returns {Promise<Blob>} PDF blob
 */
export async function generateEnhancedPDF(resumeData, templateId = 'simple', isPaid = false) {
  try {
    // Validate template access
    if (!canAccessTemplate(templateId, isPaid)) {
      throw new Error(`Template "${templateId}" requires premium access`)
    }

    // Get template configuration
    const template = getTemplateById(templateId)
    if (!template) {
      console.warn(`Template "${templateId}" not found, falling back to simple`)
      templateId = 'simple'
    }

    // Format resume data for the specific template
    const formattedData = formatResumeForTemplate(resumeData, templateId)

    const showWatermark = !isPaid

    // Create PDF document with enhanced template support
    const MyDocument = PDFDocument({
      resumeData: formattedData,
      template: templateId,
      templateConfig: template,
      showWatermark
    })

    // Generate PDF blob
    const blob = await pdf(MyDocument).toBlob()

    return blob
  } catch (error) {
    console.error('Enhanced PDF generation failed:', error)
    throw new Error(`Failed to generate PDF with template "${templateId}". ${error.message}`)
  }
}

/**
 * Generate PDF from template file (for new template system)
 * @param {Object} resumeData - Resume data to inject
 * @param {string} templateId - Template ID
 * @param {boolean} isPaid - Premium access
 * @returns {Promise<Blob>} PDF blob
 */
export async function generatePDFFromTemplate(resumeData, templateId, isPaid = false) {
  try {
    const template = getTemplateById(templateId)

    if (!template) {
      throw new Error(`Template "${templateId}" not found`)
    }

    // Check if template has source file
    if (template.sourceFile) {
      return await generatePDFFromSourceFile(resumeData, template, isPaid)
    } else {
      // Use enhanced PDF generation for built-in templates
      return await generateEnhancedPDF(resumeData, templateId, isPaid)
    }
  } catch (error) {
    console.error('PDF generation from template failed:', error)
    throw error
  }
}

/**
 * Generate PDF from source template file
 */
async function generatePDFFromSourceFile(resumeData, template, isPaid) {
  try {
    // Load the source template file
    const templatePath = `/resumes/${template.sourceFile}`

    // For PDF templates, we would need a PDF manipulation library
    // For now, we'll use the enhanced generator as fallback
    console.log(`Loading template from: ${templatePath}`)

    // In a production environment, you would:
    // 1. Load the PDF template
    // 2. Parse its structure
    // 3. Replace placeholder content with resume data
    // 4. Generate new PDF

    // For now, fallback to enhanced generation
    return await generateEnhancedPDF(resumeData, template.id, isPaid)

  } catch (error) {
    console.error('Source file PDF generation failed:', error)
    // Fallback to enhanced generation
    return await generateEnhancedPDF(resumeData, template.id, isPaid)
  }
}

/**
 * Enhanced download function with template validation
 */
export async function downloadEnhancedPDF(blob, filename = 'resume.pdf', templateId) {
  try {
    // Create blob URL
    const url = URL.createObjectURL(blob)

    // Create download link
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.style.display = 'none'

    // Add template metadata to filename
    const template = getTemplateById(templateId)
    if (template) {
      const enhancedFilename = filename.replace('.pdf', `_${template.name.replace(/\s+/g, '_')}.pdf`)
      link.download = enhancedFilename
    }

    // Trigger download
    document.body.appendChild(link)
    link.click()

    // Cleanup
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

  } catch (error) {
    console.error('Enhanced PDF download failed:', error)
    throw new Error('Failed to download PDF. Please try again.')
  }
}

/**
 * Generate and download PDF with enhanced template support
 */
export async function generateAndDownloadEnhancedPDF(resumeData, templateId = 'simple', isPaid = false, filename = null) {
  try {
    // For now, fallback to regular PDF generator until we fully implement template rendering
    console.log(`Generating PDF with template: ${templateId}`)

    // Use the original generator but with enhanced analytics
    await generateAndDownloadPDF(resumeData, templateId, isPaid, filename)

    // Log analytics for enhanced system
    logTemplateUsage(templateId, 'pdf_download', isPaid)

  } catch (error) {
    console.error('Enhanced PDF generation and download failed:', error)
    // Final fallback to basic PDF generation
    await generateAndDownloadPDF(resumeData, 'simple', isPaid, filename)
  }
}

/**
 * Generate enhanced filename based on template and resume data
 */
function generateEnhancedFilename(resumeData, template) {
  const name = resumeData.personal?.name || 'Resume'
  const templateName = template?.name.replace(/\s+/g, '_') || 'Template'
  const timestamp = new Date().toISOString().split('T')[0]

  return `${name}_${templateName}_${timestamp}.pdf`
}

/**
 * Preview enhanced PDF in new window
 */
export async function previewEnhancedPDF(resumeData, templateId = 'simple', isPaid = false) {
  try {
    const blob = await generatePDFFromTemplate(resumeData, templateId, isPaid)
    const url = URL.createObjectURL(blob)

    // Open in new window
    const newWindow = window.open(url, '_blank')

    if (!newWindow) {
      // Fallback: download if popup blocked
      const fallbackFilename = `${resumeData.personal?.name || 'Resume'}_preview.pdf`
      await downloadEnhancedPDF(blob, fallbackFilename, templateId)
      throw new Error('Popup blocked. PDF downloaded instead.')
    }

    // Cleanup URL after window closes
    setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 60000)

    // Log analytics
    logTemplateUsage(templateId, 'pdf_preview', isPaid)

  } catch (error) {
    console.error('Enhanced PDF preview failed:', error)
    throw error
  }
}

/**
 * Validate enhanced resume data for PDF generation
 */
export function validateEnhancedResumeData(resumeData, templateId) {
  const errors = []
  const warnings = []
  const template = getTemplateById(templateId)

  // Basic validation
  if (!resumeData.personal?.name) {
    errors.push('Name is required')
  }

  if (!resumeData.personal?.email) {
    errors.push('Email is required')
  }

  if (!resumeData.personal?.phone) {
    errors.push('Phone number is required')
  }

  // Template-specific validation
  if (template) {
    switch (template.category) {
      case 'technical':
        if (!resumeData.skills || resumeData.skills.length === 0) {
          errors.push('Technical skills are required for this template')
        }
        if (!resumeData.experience || resumeData.experience.length === 0) {
          warnings.push('Experience section recommended for technical templates')
        }
        break

      case 'executive':
        if (!resumeData.summary) {
          errors.push('Executive summary is required for this template')
        }
        if (!resumeData.experience || resumeData.experience.length === 0) {
          errors.push('Experience section is required for executive templates')
        }
        break

      case 'academic':
        if (!resumeData.education?.degree) {
          errors.push('Education information is required for academic templates')
        }
        break

      case 'creative':
        if (!resumeData.additional?.portfolio) {
          warnings.push('Portfolio links recommended for creative templates')
        }
        break
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  }
}

/**
 * Get estimated PDF size for enhanced templates
 */
export function getEnhancedPDFSize(resumeData, templateId) {
  let estimatedKB = 30 // Base size for enhanced templates

  const template = getTemplateById(templateId)

  // Adjust based on template complexity
  if (template) {
    switch (template.category) {
      case 'creative':
        estimatedKB += 50 // Graphics and colors
        break
      case 'executive':
        estimatedKB += 30 // Premium styling
        break
      case 'technical':
        estimatedKB += 20 // Code formatting
        break
      default:
        estimatedKB += 10
    }
  }

  // Add size based on content
  if (resumeData.summary) estimatedKB += 3
  if (resumeData.education) estimatedKB += 5
  if (resumeData.skills?.length > 0) estimatedKB += 3
  if (resumeData.experience?.length > 0) estimatedKB += resumeData.experience.length * 4
  if (resumeData.additional) estimatedKB += 3

  if (estimatedKB < 75) {
    return '< 75 KB'
  } else if (estimatedKB < 150) {
    return '< 150 KB'
  } else {
    return '< 200 KB'
  }
}

/**
 * Log template usage for analytics
 */
function logTemplateUsage(templateId, action, isPaid) {
  try {
    // In a production app, you would send this to analytics service
    console.log('Template Usage:', {
      templateId,
      action,
      isPaid,
      timestamp: new Date().toISOString()
    })

    // You could also store this in localStorage for client-side analytics
    const usage = JSON.parse(localStorage.getItem('template_usage') || '[]')
    usage.push({
      templateId,
      action,
      isPaid,
      timestamp: new Date().toISOString()
    })

    // Keep only last 100 entries
    if (usage.length > 100) {
      usage.splice(0, usage.length - 100)
    }

    localStorage.setItem('template_usage', JSON.stringify(usage))
  } catch (error) {
    console.warn('Failed to log template usage:', error)
  }
}

/**
 * Get template usage statistics
 */
export function getTemplateUsageStats() {
  try {
    const usage = JSON.parse(localStorage.getItem('template_usage') || '[]')
    const stats = {}

    usage.forEach(entry => {
      if (!stats[entry.templateId]) {
        stats[entry.templateId] = {
          downloads: 0,
          previews: 0,
          total: 0
        }
      }

      if (entry.action === 'pdf_download') {
        stats[entry.templateId].downloads++
      } else if (entry.action === 'pdf_preview') {
        stats[entry.templateId].previews++
      }

      stats[entry.templateId].total++
    })

    return stats
  } catch (error) {
    console.warn('Failed to get template usage stats:', error)
    return {}
  }
}

export default {
  generateEnhancedPDF,
  generatePDFFromTemplate,
  downloadEnhancedPDF,
  generateAndDownloadEnhancedPDF,
  previewEnhancedPDF,
  validateEnhancedResumeData,
  getEnhancedPDFSize,
  getTemplateUsageStats
}