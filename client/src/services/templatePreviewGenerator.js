/**
 * Template Preview Generator Service
 * Generates preview images and metadata for templates
 */

import html2canvas from 'html2canvas'

/**
 * Generate preview image from resume template
 * @param {Object} templateData - Template configuration
 * @param {Object} sampleData - Sample resume data for preview
 * @returns {Promise<string>} Base64 image data
 */
export async function generateTemplatePreview(templateData, sampleData) {
  try {
    // Create a temporary DOM element with the template
    const previewContainer = document.createElement('div')
    previewContainer.style.position = 'absolute'
    previewContainer.style.left = '-9999px'
    previewContainer.style.top = '0'
    previewContainer.style.width = '21cm'
    previewContainer.style.backgroundColor = 'white'
    previewContainer.style.transform = 'scale(0.3)'
    previewContainer.style.transformOrigin = '0 0'

    // Render template HTML with sample data
    previewContainer.innerHTML = renderTemplateHTML(templateData, sampleData)

    document.body.appendChild(previewContainer)

    // Generate image using html2canvas
    const canvas = await html2canvas(previewContainer, {
      scale: 0.5,
      useCORS: true,
      backgroundColor: '#ffffff',
      width: 794, // A4 width in pixels at 96 DPI
      height: 1123 // A4 height in pixels at 96 DPI
    })

    // Clean up
    document.body.removeChild(previewContainer)

    // Convert to base64
    const base64Image = canvas.toDataURL('image/png', 0.8)
    return base64Image

  } catch (error) {
    console.error('Template preview generation failed:', error)
    return generateFallbackPreview(templateData)
  }
}

/**
 * Render template HTML with sample data
 */
function renderTemplateHTML(templateData, sampleData) {
  // This is a simplified HTML renderer - in production you'd use the actual React template
  return `
    <div style="font-family: ${getTemplateFontFamily(templateData.id)}; padding: 2rem; line-height: 1.4;">
      <header style="margin-bottom: 1.5rem; ${getTemplateHeaderStyle(templateData.id)}">
        <h1 style="margin: 0; font-size: 1.8rem; font-weight: bold;">${sampleData.name}</h1>
        <div style="color: #666; margin-top: 0.5rem;">
          ${sampleData.email} • ${sampleData.phone} • ${sampleData.location}
        </div>
      </header>

      <section style="margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.1rem; font-weight: bold; margin-bottom: 0.5rem; ${getTemplateSectionStyle(templateData.id)}">
          PROFESSIONAL SUMMARY
        </h2>
        <p style="margin: 0; color: #333;">${sampleData.summary}</p>
      </section>

      <section style="margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.1rem; font-weight: bold; margin-bottom: 0.5rem; ${getTemplateSectionStyle(templateData.id)}">
          EXPERIENCE
        </h2>
        <div style="margin-bottom: 1rem;">
          <div style="font-weight: bold;">${sampleData.jobTitle}</div>
          <div style="color: #666;">${sampleData.company} • ${sampleData.duration}</div>
          <ul style="margin: 0.5rem 0; padding-left: 1.2rem;">
            <li style="margin-bottom: 0.3rem;">Achieved 150% of sales targets through strategic client engagement</li>
            <li style="margin-bottom: 0.3rem;">Led cross-functional team of 5 members to deliver key projects</li>
          </ul>
        </div>
      </section>

      <section style="margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.1rem; font-weight: bold; margin-bottom: 0.5rem; ${getTemplateSectionStyle(templateData.id)}">
          EDUCATION
        </h2>
        <div>
          <div style="font-weight: bold;">${sampleData.degree}</div>
          <div style="color: #666;">${sampleData.university} • ${sampleData.graduationYear}</div>
        </div>
      </section>

      <section>
        <h2 style="font-size: 1.1rem; font-weight: bold; margin-bottom: 0.5rem; ${getTemplateSectionStyle(templateData.id)}">
          SKILLS
        </h2>
        <div style="color: #333;">${sampleData.skills.join(', ')}</div>
      </section>
    </div>
  `
}

/**
 * Get font family based on template
 */
function getTemplateFontFamily(templateId) {
  switch (templateId) {
    case 'professional':
    case 'executive_modern':
    case 'consulting':
      return 'Georgia, serif'
    case 'minimal':
    case 'startup_modern':
    case 'marketing_creative':
      return 'Helvetica Neue, Arial, sans-serif'
    case 'tech_developer':
    case 'deedy':
      return 'Monaco, Courier New, monospace'
    default:
      return 'Arial, sans-serif'
  }
}

/**
 * Get header styling based on template
 */
function getTemplateHeaderStyle(templateId) {
  switch (templateId) {
    case 'minimal':
      return 'text-align: center; border-bottom: 1px solid #eee; padding-bottom: 1rem;'
    case 'creative_designer':
    case 'marketing_creative':
      return 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem; border-radius: 0.5rem;'
    case 'tech_developer':
      return 'border-left: 4px solid #0066cc; padding-left: 1rem;'
    default:
      return 'border-bottom: 2px solid #333; padding-bottom: 0.5rem;'
  }
}

/**
 * Get section styling based on template
 */
function getTemplateSectionStyle(templateId) {
  switch (templateId) {
    case 'creative_designer':
    case 'marketing_creative':
      return 'color: #667eea;'
    case 'tech_developer':
    case 'deedy':
      return 'color: #0066cc; border-bottom: 1px solid #0066cc;'
    case 'executive_modern':
    case 'consulting':
      return 'color: #2c3e50; text-transform: uppercase; letter-spacing: 1px;'
    default:
      return 'color: #333; text-transform: uppercase;'
  }
}

/**
 * Generate fallback preview for failed generations
 */
function generateFallbackPreview(templateData) {
  const canvas = document.createElement('canvas')
  canvas.width = 300
  canvas.height = 400
  const ctx = canvas.getContext('2d')

  // Background
  ctx.fillStyle = '#f8f9fa'
  ctx.fillRect(0, 0, 300, 400)

  // Template name
  ctx.fillStyle = '#333'
  ctx.font = 'bold 16px Arial'
  ctx.textAlign = 'center'
  ctx.fillText(templateData.name, 150, 50)

  // Placeholder content
  ctx.fillStyle = '#666'
  ctx.font = '12px Arial'

  // Header placeholder
  ctx.fillRect(20, 80, 260, 40)

  // Section placeholders
  for (let i = 0; i < 3; i++) {
    const y = 140 + i * 80
    ctx.fillRect(20, y, 200, 15)
    ctx.fillRect(20, y + 20, 240, 8)
    ctx.fillRect(20, y + 35, 220, 8)
  }

  return canvas.toDataURL('image/png', 0.8)
}

/**
 * Sample data for preview generation
 */
export const SAMPLE_RESUME_DATA = {
  name: 'Alex Johnson',
  email: 'alex.johnson@email.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  summary: 'Results-driven professional with 5+ years of experience in technology and business development. Proven track record of leading cross-functional teams and driving revenue growth.',
  jobTitle: 'Senior Software Engineer',
  company: 'TechCorp Inc.',
  duration: 'Jan 2020 - Present',
  degree: 'Bachelor of Science in Computer Science',
  university: 'Stanford University',
  graduationYear: '2018',
  skills: ['JavaScript', 'Python', 'React', 'Node.js', 'AWS', 'Team Leadership']
}

/**
 * Batch generate previews for all templates
 */
export async function generateAllTemplatePreviews(templates) {
  const previews = {}

  for (const template of templates) {
    try {
      console.log(`Generating preview for ${template.name}...`)
      const preview = await generateTemplatePreview(template, SAMPLE_RESUME_DATA)
      previews[template.id] = preview

      // Small delay to prevent overwhelming the browser
      await new Promise(resolve => setTimeout(resolve, 500))
    } catch (error) {
      console.error(`Failed to generate preview for ${template.name}:`, error)
      previews[template.id] = generateFallbackPreview(template)
    }
  }

  return previews
}

/**
 * Save preview to localStorage for caching
 */
export function savePreviewToCache(templateId, previewData) {
  try {
    const cacheKey = `template_preview_${templateId}`
    localStorage.setItem(cacheKey, previewData)
  } catch (error) {
    console.warn('Failed to cache template preview:', error)
  }
}

/**
 * Load preview from localStorage cache
 */
export function loadPreviewFromCache(templateId) {
  try {
    const cacheKey = `template_preview_${templateId}`
    return localStorage.getItem(cacheKey)
  } catch (error) {
    console.warn('Failed to load cached template preview:', error)
    return null
  }
}

/**
 * Clear all cached previews
 */
export function clearPreviewCache() {
  try {
    const keys = Object.keys(localStorage)
    keys.forEach(key => {
      if (key.startsWith('template_preview_')) {
        localStorage.removeItem(key)
      }
    })
  } catch (error) {
    console.warn('Failed to clear preview cache:', error)
  }
}

export default {
  generateTemplatePreview,
  generateAllTemplatePreviews,
  savePreviewToCache,
  loadPreviewFromCache,
  clearPreviewCache,
  SAMPLE_RESUME_DATA
}