/**
 * Word Document Generator Service
 * Generates .docx files using a simplified document structure
 */

/**
 * Generate Word document content as HTML string
 * This approach allows for easy conversion to .docx format
 */
function generateWordHTML(resumeData, template = 'simple', isPaid = false) {
  const showWatermark = !isPaid

  // Template-specific styling
  const templateStyles = {
    simple: {
      fontFamily: 'Arial, sans-serif',
      fontSize: '11pt',
      headerSize: '16pt',
      sectionSize: '12pt',
      spacing: '6pt'
    },
    professional: {
      fontFamily: 'Times New Roman, serif',
      fontSize: '12pt',
      headerSize: '18pt',
      sectionSize: '14pt',
      spacing: '8pt'
    },
    minimal: {
      fontFamily: 'Calibri, sans-serif',
      fontSize: '11pt',
      headerSize: '20pt',
      sectionSize: '13pt',
      spacing: '10pt'
    }
  }

  const style = templateStyles[template] || templateStyles.simple

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Resume - ${resumeData.personal?.name || 'Professional'}</title>
      <style>
        @page {
          size: A4 portrait;
          margin: 0.75in 1in;
          -webkit-print-color-adjust: exact;
        }

        body {
          font-family: ${style.fontFamily};
          font-size: ${style.fontSize};
          line-height: 1.4;
          margin: 0;
          padding: 0;
          color: #000000;
          max-width: 8.5in;
          min-height: 11in;
          width: 100%;
          box-sizing: border-box;
          ${showWatermark ? `
            background-image: url('data:image/svg+xml,${generateWatermarkSVG()}');
            background-repeat: no-repeat;
            background-position: center;
            background-attachment: fixed;
          ` : ''}
        }

        .header {
          text-align: center;
          margin-bottom: 20pt;
          ${template === 'professional' ? 'border-bottom: 2px solid #2563EB;' : ''}
          ${template === 'simple' ? 'border-bottom: 1px solid #CCCCCC;' : ''}
          padding-bottom: 10pt;
        }

        .name {
          font-size: ${style.headerSize};
          font-weight: bold;
          margin-bottom: 5pt;
          ${template === 'professional' ? 'color: #1E40AF;' : ''}
        }

        .contact-info {
          font-size: 10pt;
          color: #666666;
          margin-bottom: 5pt;
        }

        .section {
          margin-bottom: ${style.spacing};
        }

        .section-title {
          font-size: ${style.sectionSize};
          font-weight: bold;
          text-transform: uppercase;
          margin-bottom: 6pt;
          ${template === 'professional' ? 'color: #1E40AF; border-bottom: 1px solid #E5E7EB;' : ''}
          ${template === 'minimal' ? 'letter-spacing: 1pt;' : ''}
        }

        .content {
          margin-bottom: 8pt;
        }

        .education-item, .experience-item {
          margin-bottom: 10pt;
        }

        .degree, .job-title {
          font-weight: bold;
          margin-bottom: 2pt;
        }

        .institution, .duration {
          color: #666666;
          margin-bottom: 2pt;
        }

        .details {
          font-size: 10pt;
          color: #888888;
        }

        .skills-category {
          font-weight: bold;
          margin-bottom: 2pt;
        }

        .skills-list {
          margin-bottom: 6pt;
          margin-left: 10pt;
        }

        .bullet-list {
          margin-left: 15pt;
        }

        .bullet-item {
          margin-bottom: 3pt;
        }

        .additional-info {
          font-size: 10pt;
        }

        /* Enforce A4 constraints */
        html, body {
          width: 210mm;
          max-width: 210mm;
          margin: 0 auto;
          padding: 15mm 20mm;
          box-sizing: border-box;
        }

        .container {
          max-width: 170mm;
          width: 100%;
          margin: 0 auto;
          overflow-wrap: break-word;
          word-wrap: break-word;
        }

        @media print {
          html, body {
            width: 210mm;
            margin: 0;
            padding: 15mm 20mm;
          }
          .section {
            break-inside: avoid;
            page-break-inside: avoid;
          }
          .container {
            max-width: none;
            width: 100%;
          }
        }

        @media screen {
          body {
            background: #f5f5f5;
            padding: 20px;
          }
          .container {
            background: white;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
            padding: 20mm;
            margin: 20px auto;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
      <!-- Header Section -->
      <div class="header">
        <div class="name">${resumeData.personal?.name || 'Your Name'}</div>
        <div class="contact-info">
          ${[
            resumeData.personal?.email,
            resumeData.personal?.phone,
            resumeData.personal?.city,
            resumeData.personal?.linkedin
          ].filter(Boolean).join(' • ')}
        </div>
      </div>

      ${resumeData.summary ? `
      <!-- Professional Summary -->
      <div class="section">
        <div class="section-title">Professional Summary</div>
        <div class="content">
          ${resumeData.summary}
        </div>
      </div>
      ` : ''}

      ${resumeData.education ? `
      <!-- Education -->
      <div class="section">
        <div class="section-title">Education</div>
        <div class="education-item">
          <div class="degree">${resumeData.education.degree}</div>
          <div class="institution">${resumeData.education.institution}</div>
          <div class="details">
            ${resumeData.education.year}${resumeData.education.score ? ` • ${resumeData.education.score}` : ''}
          </div>
        </div>
      </div>
      ` : ''}

      ${resumeData.skills && resumeData.skills.length > 0 ? `
      <!-- Skills -->
      <div class="section">
        <div class="section-title">Skills</div>
        ${resumeData.skills.map(skillSection => `
          <div class="content">
            <div class="skills-category">${skillSection.title}:</div>
            <div class="skills-list">${skillSection.bullets.join(', ')}</div>
          </div>
        `).join('')}
      </div>
      ` : ''}

      ${resumeData.experience ? `
      <!-- Experience -->
      <div class="section">
        <div class="section-title">Experience</div>
        <div class="experience-item">
          <div class="job-title">${resumeData.experience.title}</div>
          <div class="duration">${resumeData.experience.duration}</div>
          <div class="bullet-list">
            ${resumeData.experience.responsibilities.map(resp => `
              <div class="bullet-item">• ${resp}</div>
            `).join('')}
          </div>
        </div>
      </div>
      ` : ''}

      ${resumeData.additional?.languages && resumeData.additional.languages.length > 0 ? `
      <!-- Languages -->
      <div class="section">
        <div class="section-title">Languages</div>
        <div class="additional-info">
          ${resumeData.additional.languages.join(', ')}
        </div>
      </div>
      ` : ''}

      ${resumeData.additional?.interests && resumeData.additional.interests.length > 0 ? `
      <!-- Interests -->
      <div class="section">
        <div class="section-title">Interests</div>
        <div class="additional-info">
          ${resumeData.additional.interests.join(', ')}
        </div>
      </div>
      ` : ''}
      </div>
    </body>
    </html>
  `

  return html
}

/**
 * Generate watermark SVG for free users
 */
function generateWatermarkSVG() {
  const svg = `
    <svg width="400" height="200" xmlns="http://www.w3.org/2000/svg">
      <text x="200" y="100"
            text-anchor="middle"
            dominant-baseline="middle"
            font-family="Arial, sans-serif"
            font-size="24"
            fill="rgba(200, 200, 200, 0.3)"
            transform="rotate(-45 200 100)">
        Created with ResumeSetu - Get Premium
      </text>
    </svg>
  `
  return encodeURIComponent(svg)
}

/**
 * Generate and download Word document
 * @param {Object} resumeData - The final resume data
 * @param {string} template - Template type
 * @param {boolean} isPaid - Whether user has paid subscription
 * @param {string} filename - Optional filename
 */
export async function generateAndDownloadWord(resumeData, template = 'simple', isPaid = false, filename = null) {
  try {
    // Generate filename if not provided
    const finalFilename = filename || `${resumeData.personal?.name || 'Resume'}_${template}.doc`

    // Generate HTML content
    const htmlContent = generateWordHTML(resumeData, template, isPaid)

    // Create blob with HTML content (will be opened as Word document)
    const blob = new Blob([htmlContent], {
      type: 'application/msword'
    })

    // Create download link
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = finalFilename
    link.style.display = 'none'

    // Trigger download
    document.body.appendChild(link)
    link.click()

    // Cleanup
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

  } catch (error) {
    console.error('Word document generation failed:', error)
    throw new Error('Failed to generate Word document. Please try again.')
  }
}

/**
 * Generate Word document as blob
 * @param {Object} resumeData - The final resume data
 * @param {string} template - Template type
 * @param {boolean} isPaid - Whether user has paid subscription
 * @returns {Promise<Blob>} Word document blob
 */
export async function generateWordBlob(resumeData, template = 'simple', isPaid = false) {
  try {
    const htmlContent = generateWordHTML(resumeData, template, isPaid)

    return new Blob([htmlContent], {
      type: 'application/msword'
    })

  } catch (error) {
    console.error('Word blob generation failed:', error)
    throw new Error('Failed to generate Word document.')
  }
}

/**
 * Get estimated Word document size
 * @param {Object} resumeData - The resume data
 * @returns {string} Estimated file size
 */
export function getEstimatedWordSize(resumeData) {
  let estimatedKB = 15 // Base HTML document size

  // Add size based on content
  if (resumeData.summary) estimatedKB += 1
  if (resumeData.education) estimatedKB += 2
  if (resumeData.skills?.length > 0) estimatedKB += 1
  if (resumeData.experience) estimatedKB += 3
  if (resumeData.additional) estimatedKB += 1

  if (estimatedKB < 30) {
    return '< 30 KB'
  } else if (estimatedKB < 50) {
    return '< 50 KB'
  } else {
    return '< 80 KB'
  }
}

export default {
  generateAndDownloadWord,
  generateWordBlob,
  getEstimatedWordSize
}