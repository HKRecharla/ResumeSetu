import { pdf } from '@react-pdf/renderer'
import PDFDocument from '../components/pdf/PDFDocument'

/**
 * Generate PDF blob from resume data
 * @param {Object} resumeData - The final resume data from ResumeContext
 * @param {string} template - Template type ('simple', 'professional', 'minimal')
 * @param {boolean} isPaid - Whether user has paid subscription
 * @returns {Promise<Blob>} PDF blob
 */
export async function generatePDF(resumeData, template = 'simple', isPaid = false) {
  try {
    const showWatermark = !isPaid

    // Create PDF document
    const MyDocument = PDFDocument({
      resumeData,
      template,
      showWatermark
    })

    // Generate PDF blob
    const blob = await pdf(MyDocument).toBlob()

    return blob
  } catch (error) {
    console.error('PDF generation failed:', error)
    throw new Error('Failed to generate PDF. Please try again.')
  }
}

/**
 * Download PDF blob as file
 * @param {Blob} blob - PDF blob
 * @param {string} filename - Filename for download
 */
export function downloadPDF(blob, filename = 'resume.pdf') {
  try {
    // Create blob URL
    const url = URL.createObjectURL(blob)

    // Create download link
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.style.display = 'none'

    // Trigger download
    document.body.appendChild(link)
    link.click()

    // Cleanup
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

  } catch (error) {
    console.error('PDF download failed:', error)
    throw new Error('Failed to download PDF. Please try again.')
  }
}

/**
 * Generate and download PDF in one step
 * @param {Object} resumeData - The final resume data
 * @param {string} template - Template type
 * @param {boolean} isPaid - Whether user has paid subscription
 * @param {string} filename - Optional filename
 * @returns {Promise<void>}
 */
export async function generateAndDownloadPDF(resumeData, template = 'simple', isPaid = false, filename = null) {
  try {
    // Generate filename if not provided
    const finalFilename = filename || `${resumeData.personal?.name || 'Resume'}_${template}.pdf`

    // Generate PDF
    const blob = await generatePDF(resumeData, template, isPaid)

    // Download PDF
    downloadPDF(blob, finalFilename)

  } catch (error) {
    console.error('PDF generation and download failed:', error)
    throw error
  }
}

/**
 * Preview PDF in new window/tab
 * @param {Object} resumeData - The final resume data
 * @param {string} template - Template type
 * @param {boolean} isPaid - Whether user has paid subscription
 * @returns {Promise<void>}
 */
export async function previewPDF(resumeData, template = 'simple', isPaid = false) {
  try {
    const blob = await generatePDF(resumeData, template, isPaid)
    const url = URL.createObjectURL(blob)

    // Open in new window
    const newWindow = window.open(url, '_blank')

    if (!newWindow) {
      // Fallback: download if popup blocked
      downloadPDF(blob, `${resumeData.personal?.name || 'Resume'}_preview.pdf`)
      throw new Error('Popup blocked. PDF downloaded instead.')
    }

    // Cleanup URL after window closes (fallback cleanup after 1 minute)
    setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 60000)

  } catch (error) {
    console.error('PDF preview failed:', error)
    throw error
  }
}

/**
 * Validate resume data for PDF generation
 * @param {Object} resumeData - The resume data to validate
 * @returns {Object} Validation result
 */
export function validateResumeData(resumeData) {
  const errors = []
  const warnings = []

  // Required fields
  if (!resumeData.personal?.name) {
    errors.push('Name is required')
  }

  if (!resumeData.personal?.email) {
    errors.push('Email is required')
  }

  if (!resumeData.personal?.phone) {
    errors.push('Phone number is required')
  }

  if (!resumeData.education?.degree) {
    errors.push('Education information is required')
  }

  // Warnings for optional but recommended fields
  if (!resumeData.summary) {
    warnings.push('Professional summary is recommended')
  }

  if (!resumeData.skills || resumeData.skills.length === 0) {
    warnings.push('Skills section is recommended')
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  }
}

/**
 * Get estimated PDF size
 * @param {Object} resumeData - The resume data
 * @returns {string} Estimated file size
 */
export function getEstimatedPDFSize(resumeData) {
  let estimatedKB = 25 // Base PDF size

  // Add size based on content
  if (resumeData.summary) estimatedKB += 2
  if (resumeData.education) estimatedKB += 3
  if (resumeData.skills?.length > 0) estimatedKB += 2
  if (resumeData.experience) estimatedKB += 5
  if (resumeData.additional) estimatedKB += 2

  if (estimatedKB < 50) {
    return '< 50 KB'
  } else if (estimatedKB < 100) {
    return '< 100 KB'
  } else {
    return '< 150 KB'
  }
}

export default {
  generatePDF,
  downloadPDF,
  generateAndDownloadPDF,
  previewPDF,
  validateResumeData,
  getEstimatedPDFSize
}