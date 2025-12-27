import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  FileTextIcon,
  TrendingUpIcon,
  ClockIcon
} from 'lucide-react'

const SAMPLE_ANALYSIS = {
  score: 72,
  totalIssues: 8,
  recommendations: [
    'Replace weak action verbs with stronger alternatives',
    'Add missing required sections to complete your resume',
    'Include specific metrics and numbers where possible'
  ],
  strengths: [
    'Good use of bullet points',
    'Professional contact information',
    'Relevant work experience included'
  ]
}

const ISSUE_BREAKDOWN = {
  high: 3,
  medium: 4,
  low: 1
}

function AnalysisScreen() {
  const navigate = useNavigate()
  const [analyzing, setAnalyzing] = useState(true)
  const [analysis, setAnalysis] = useState(null)
  const [resumeData, setResumeData] = useState(null)

  useEffect(() => {
    // Get uploaded resume data
    const uploadedResume = sessionStorage.getItem('uploadedResume')
    const resumeContent = sessionStorage.getItem('resumeContent')

    if (!uploadedResume) {
      // No uploaded resume, redirect back to upload
      navigate('/fix/upload')
      return
    }

    setResumeData(JSON.parse(uploadedResume))

    // Simulate analysis process
    analyzeResume(resumeContent)
  }, [navigate])

  const analyzeResume = async (content) => {
    try {
      // Get parsed resume data
      const parsedDataStr = sessionStorage.getItem('parsedResumeData')
      const parsedData = parsedDataStr ? JSON.parse(parsedDataStr) : null

      if (!parsedData) {
        throw new Error('No parsed resume data found')
      }

      // Call the analysis API
      const response = await fetch('http://localhost:3001/api/analyze-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData: parsedData })
      })

      if (!response.ok) {
        throw new Error('Analysis request failed')
      }

      const result = await response.json()

      if (result.success) {
        setAnalysis(result.analysis)
        // Store suggestions for the next screen
        sessionStorage.setItem('resumeSuggestions', JSON.stringify(result.suggestions))
      } else {
        throw new Error(result.error || 'Analysis failed')
      }
    } catch (error) {
      console.error('Analysis failed:', error)
      setAnalysis({ error: error.message || 'Analysis failed. Please try again.' })
    } finally {
      setAnalyzing(false)
    }
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBackground = (score) => {
    if (score >= 80) return 'from-green-500 to-green-600'
    if (score >= 60) return 'from-yellow-500 to-yellow-600'
    return 'from-red-500 to-red-600'
  }

  const handleViewSuggestions = () => {
    navigate('/fix/suggestions')
  }

  const handleBack = () => {
    navigate('/fix/upload')
  }

  if (analyzing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md mx-auto text-center">
          <div className="relative">
            {/* Animated circle */}
            <div className="w-24 h-24 mx-auto mb-6 relative">
              <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <FileTextIcon className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Analyzing Your Resume
          </h2>
          <p className="text-gray-600 mb-6">
            Our AI is carefully reviewing your resume for grammar, structure, and impact...
          </p>

          <div className="space-y-3 text-sm text-gray-500">
            <div className="flex items-center justify-center gap-2">
              <ClockIcon className="w-4 h-4" />
              <span>Extracting and parsing content</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-green-600" />
              <span>Checking grammar and language</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <TrendingUpIcon className="w-4 h-4" />
              <span>Identifying improvement opportunities</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!analysis || analysis.error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md mx-auto text-center">
          <AlertTriangleIcon className="w-16 h-16 text-red-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Analysis Failed
          </h2>
          <p className="text-gray-600 mb-6">
            {analysis?.error || 'Something went wrong while analyzing your resume.'}
          </p>
          <button
            onClick={handleBack}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={handleBack}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Resume Analysis Complete</h1>
            <p className="text-gray-600">
              {resumeData?.name} • {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Score Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full bg-gray-200"></div>
                  <div
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${getScoreBackground(analysis.score)}`}
                    style={{
                      background: `conic-gradient(from 0deg, rgb(59 130 246) ${analysis.score}%, rgb(229 231 235) ${analysis.score}%)`
                    }}
                  ></div>
                  <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${getScoreColor(analysis.score)}`}>
                        {analysis.score}
                      </div>
                      <div className="text-xs text-gray-500">/ 100</div>
                    </div>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Resume Score
                </h3>
                <p className="text-sm text-gray-600">
                  {analysis.score >= 80 ? 'Excellent!' :
                   analysis.score >= 60 ? 'Good, but can be improved' :
                   'Needs significant improvement'}
                </p>
              </div>
            </div>

            {/* Issue Breakdown */}
            <div className="bg-white rounded-xl shadow-sm border p-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Issues Found
              </h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">High Priority</span>
                  </div>
                  <span className="text-sm font-medium">{ISSUE_BREAKDOWN.high}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Medium Priority</span>
                  </div>
                  <span className="text-sm font-medium">{ISSUE_BREAKDOWN.medium}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Low Priority</span>
                  </div>
                  <span className="text-sm font-medium">{ISSUE_BREAKDOWN.low}</span>
                </div>
              </div>

              <div className="pt-4 border-t mt-4">
                <div className="flex items-center justify-between text-sm font-medium">
                  <span>Total Issues:</span>
                  <span>{analysis.totalIssues}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recommendations */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUpIcon className="w-5 h-5 text-blue-600" />
                Key Recommendations
              </h3>

              <div className="space-y-3">
                {analysis.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                    <AlertTriangleIcon className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <p className="text-sm text-gray-700">{rec}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths */}
            {analysis.strengths?.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <CheckCircleIcon className="w-5 h-5 text-green-600" />
                  Strengths
                </h3>

                <div className="space-y-3">
                  {analysis.strengths.map((strength, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
                      <p className="text-sm text-gray-700">{strength}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Button */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Ready to Fix Your Resume?
              </h3>
              <p className="text-gray-600 mb-4">
                Review and apply our suggestions to improve your resume score.
              </p>

              <button
                onClick={handleViewSuggestions}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
              >
                View {analysis.totalIssues} Suggestions →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalysisScreen