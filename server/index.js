import express from 'express'
import cors from 'cors'
import multer from 'multer'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import resumeParserRouter from './routes/resumeParser.js'
import paymentRouter from './routes/payment.js'
import authRouter from './routes/auth.js'
import database from './services/database.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRouter)
app.use('/api', resumeParserRouter)
app.use('/api', paymentRouter)

// File upload config
const storage = multer.memoryStorage()
const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ['application/pdf', 'application/msword', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
    if (allowed.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Invalid file type'), false)
    }
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Parse resume endpoint
app.post('/api/parse-resume', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    // For now, return mock parsed data
    // In production, use pdf-parse for PDFs and mammoth for DOCX
    const mockParsedData = {
      sections: {
        contact: { name: 'Extracted Name', email: 'email@example.com', phone: '9876543210' },
        education: [{ degree: 'B.Tech', institution: 'Sample University', year: '2023' }],
        experience: [{ title: 'Intern', company: 'Sample Corp', duration: '3 months' }],
        skills: ['Communication', 'MS Office', 'Teamwork']
      },
      rawText: 'Sample extracted text from resume...',
      fileType: req.file.mimetype
    }

    res.json({ success: true, data: mockParsedData })
  } catch (error) {
    console.error('Parse error:', error)
    res.status(500).json({ error: 'Failed to parse resume' })
  }
})

// Analyze resume endpoint
app.post('/api/analyze-resume', async (req, res) => {
  try {
    const { resumeData } = req.body

    if (!resumeData) {
      return res.status(400).json({ error: 'No resume data provided' })
    }

    // Import the analyzer dynamically to avoid import issues
    const { analyzeResume } = await import('./services/resumeAnalyzer.js')

    // Analyze the resume
    const analysis = analyzeResume(resumeData)

    // Transform issues into suggestions format
    const suggestions = analysis.issues.map((issue, index) => ({
      id: index + 1,
      type: issue.type,
      section: issue.section || 'general',
      original: issue.original || '',
      improved: issue.suggestions?.[0] || '',
      description: issue.description,
      severity: issue.severity,
      context: issue.context
    }))

    res.json({
      success: true,
      analysis: {
        score: analysis.score,
        totalIssues: analysis.issues.length,
        recommendations: analysis.recommendations,
        strengths: analysis.strengths
      },
      suggestions
    })
  } catch (error) {
    console.error('Analysis error:', error)
    res.status(500).json({ error: 'Failed to analyze resume' })
  }
})

// Payment endpoints (Razorpay placeholders)
app.post('/api/create-order', (req, res) => {
  const { plan } = req.body
  
  // In production, create Razorpay order here
  const mockOrder = {
    id: 'order_' + Date.now(),
    amount: plan === 'lifetime' ? 9900 : 4900, // in paise
    currency: 'INR'
  }

  res.json({ success: true, order: mockOrder })
})

app.post('/api/verify-payment', (req, res) => {
  const { orderId, paymentId, signature } = req.body

  // In production, verify with Razorpay
  // For now, always succeed
  res.json({ success: true, verified: true })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

// Initialize database and start server
async function startServer() {
  try {
    await database.initialize()

    app.listen(PORT, () => {
      console.log(`🚀 ResumeSetu server running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

startServer()
