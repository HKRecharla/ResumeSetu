import express from 'express'
import multer from 'multer'
import pdfParse from 'pdf-parse'
import mammoth from 'mammoth'

const router = express.Router()

// Configure multer for file uploads
const storage = multer.memoryStorage()
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ]

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Invalid file type. Please upload PDF, DOC, DOCX, or TXT files.'))
    }
  }
})

/**
 * Parse uploaded resume and extract text content
 * POST /api/parse-resume
 */
router.post('/parse-resume', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded',
        message: 'Please upload a resume file'
      })
    }

    const { buffer, mimetype, originalname } = req.file
    let extractedText = ''
    let sections = {}

    switch (mimetype) {
      case 'application/pdf':
        try {
          const pdfData = await pdfParse(buffer)
          extractedText = pdfData.text
        } catch (error) {
          throw new Error('Failed to parse PDF file. Please ensure it contains readable text.')
        }
        break

      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        try {
          const result = await mammoth.extractRawText({ buffer })
          extractedText = result.value
        } catch (error) {
          throw new Error('Failed to parse DOCX file.')
        }
        break

      case 'application/msword':
        // For older .doc files, we'll use a simpler approach
        // Note: This might not work perfectly for all .doc files
        try {
          extractedText = buffer.toString('utf8')
          // Clean up the extracted text
          extractedText = extractedText.replace(/[^\x20-\x7E\n\r]/g, '')
        } catch (error) {
          throw new Error('Failed to parse DOC file. Please try converting to DOCX or PDF.')
        }
        break

      case 'text/plain':
        extractedText = buffer.toString('utf8')
        break

      default:
        return res.status(400).json({
          error: 'Unsupported file type',
          message: 'Please upload a PDF, DOC, DOCX, or TXT file'
        })
    }

    // Clean up extracted text
    extractedText = extractedText.trim()

    if (!extractedText) {
      return res.status(400).json({
        error: 'No text content found',
        message: 'The uploaded file appears to be empty or contains no readable text'
      })
    }

    // Extract sections from the text
    sections = extractSections(extractedText)

    // Validate that we found meaningful content
    if (Object.keys(sections).length === 0) {
      return res.status(400).json({
        error: 'No resume sections detected',
        message: 'Please ensure your resume has standard sections like Experience, Education, Skills, etc.'
      })
    }

    res.json({
      success: true,
      filename: originalname,
      extractedText,
      sections,
      metadata: {
        fileType: mimetype,
        fileSize: buffer.length,
        wordCount: extractedText.split(/\s+/).length,
        parsedAt: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('Resume parsing error:', error)

    res.status(500).json({
      error: 'Parsing failed',
      message: error.message || 'Failed to parse the resume file'
    })
  }
})

/**
 * Extract sections from resume text
 */
function extractSections(text) {
  const sections = {}
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean)

  // Common section headers
  const sectionPatterns = {
    personal: /^(contact|personal|info)/i,
    summary: /^(summary|objective|profile|about)/i,
    experience: /^(experience|work|employment|career|professional)/i,
    education: /^(education|academic|qualification)/i,
    skills: /^(skills|technical|competencies|expertise)/i,
    projects: /^(projects|portfolio)/i,
    certifications: /^(certification|certificate|license)/i,
    awards: /^(awards|achievement|honor)/i,
    languages: /^(language|linguistic)/i,
    references: /^(reference)/i
  }

  let currentSection = 'other'
  let currentContent = []

  // Extract personal info from top of resume
  const topLines = lines.slice(0, 10).join(' ')
  const emailMatch = topLines.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/)
  const phoneMatch = topLines.match(/(\+?1?[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/)

  if (emailMatch || phoneMatch) {
    sections.personal = {
      email: emailMatch ? emailMatch[0] : null,
      phone: phoneMatch ? phoneMatch[0] : null,
      rawContent: lines.slice(0, 3).join('\n')
    }
  }

  // Process each line
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    // Check if this line is a section header
    let foundSection = null
    for (const [sectionName, pattern] of Object.entries(sectionPatterns)) {
      if (pattern.test(line)) {
        foundSection = sectionName
        break
      }
    }

    if (foundSection) {
      // Save previous section content
      if (currentContent.length > 0) {
        sections[currentSection] = {
          rawContent: currentContent.join('\n'),
          bullets: extractBullets(currentContent)
        }
      }

      // Start new section
      currentSection = foundSection
      currentContent = []
    } else {
      // Add content to current section
      if (line.length > 0) {
        currentContent.push(line)
      }
    }
  }

  // Save last section
  if (currentContent.length > 0) {
    sections[currentSection] = {
      rawContent: currentContent.join('\n'),
      bullets: extractBullets(currentContent)
    }
  }

  return sections
}

/**
 * Extract bullet points from section content
 */
function extractBullets(lines) {
  const bullets = []

  for (const line of lines) {
    // Check if line looks like a bullet point
    if (line.match(/^[\s]*[•·▪▫‣⁃-]\s+/) ||
        line.match(/^[\s]*\d+\.\s+/) ||
        line.length > 20 && line.includes(' ')) {

      // Clean up the bullet point
      const cleaned = line
        .replace(/^[\s]*[•·▪▫‣⁃-]\s+/, '')
        .replace(/^[\s]*\d+\.\s+/, '')
        .trim()

      if (cleaned.length > 5) {
        bullets.push(cleaned)
      }
    }
  }

  return bullets
}

export default router