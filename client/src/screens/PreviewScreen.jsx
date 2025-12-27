import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useResume } from '../context/ResumeContext'
import { useUser } from '../context/UserContext'
import { useTranslation } from '../hooks/useTranslation'
import { FREE_TIER } from '../constants'
import usePremiumStatus from '../hooks/usePremiumStatus'
import useAnalytics from '../hooks/useAnalytics'

import ResumePreview from '../components/ResumePreview'
import TemplateSelector from '../components/TemplateSelector'
import EnhancedTemplateSelector from '../components/EnhancedTemplateSelector'
import QuickEditPanel from '../components/QuickEditPanel'
import ATSScoreCard from '../components/ATSScoreCard'
import { generateAndDownloadPDF } from '../services/pdfGenerator'
import { generateAndDownloadEnhancedPDF } from '../services/enhancedPdfGenerator'
import { generateAndDownloadWord } from '../services/wordGenerator'
import { calculateATSScore } from '../services/atsScoreCalculator'

import {
  Download as DownloadIcon,
  Edit as EditIcon,
  ArrowLeft as ArrowLeftIcon,
  Tablet as TabletIcon,
  Monitor as MonitorIcon,
  FileText as FileTextIcon,
  AlertTriangle,
  X
} from 'lucide-react'

function PreviewScreen() {
  const navigate = useNavigate()
  const { finalResumeData, isGenerating, selectedTemplate, resumeData, isResumeComplete, regenerateContent } = useResume()
  const { downloadCount, isPremium, incrementDownload, isAuthenticated } = useUser()
  const { t } = useTranslation()
  const {
    isPremium: isPremiumNew,
    checkAccess,
    incrementDownloads,
    downloadsRemaining,
    PREMIUM_FEATURES
  } = usePremiumStatus()

  const { trackDownload, trackUserAction } = useAnalytics()

  const [activeTab, setActiveTab] = useState('preview') // 'preview', 'templates', 'edit', 'ats'
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadFormat, setDownloadFormat] = useState('pdf') // 'pdf' or 'word'
  const [atsScore, setATSScore] = useState(null)
  const [showATSWarning, setShowATSWarning] = useState(false)

  // Calculate ATS score
  useEffect(() => {
    if (finalResumeData) {
      const score = calculateATSScore(finalResumeData);
      setATSScore(score);
    }
  }, [finalResumeData]);

  // Handle missing resume data
  useEffect(() => {
    if (!finalResumeData && !isGenerating) {
      // If we have resume data but no final data, try to regenerate
      if (isResumeComplete) {
        regenerateContent()
      } else {
        // Only redirect if we truly have no resume data
        const timer = setTimeout(() => {
          if (isAuthenticated) {
            navigate('/dashboard')
          } else {
            navigate('/build/fresher/1')
          }
        }, 1000) // Give some time for data to load

        return () => clearTimeout(timer)
      }
    }
  }, [finalResumeData, isGenerating, isAuthenticated, isResumeComplete, regenerateContent, navigate])

  const canDownload = isPremium || downloadsRemaining > 0

  const handleDownload = async (format = downloadFormat) => {
    // Check ATS score before download
    if (atsScore && atsScore.score < 60) {
      setShowATSWarning(true);
      return;
    }

    await downloadFile(format);
  }

  const downloadFile = async (format = downloadFormat) => {
    // Track download attempt
    trackDownload(format, selectedTemplate, isPremium)

    // Check download access - redirect to auth after 5 downloads
    if (!checkAccess(PREMIUM_FEATURES.UNLIMITED_DOWNLOADS)) {
      trackUserAction('download_limit_reached', { format, downloadsRemaining })
      navigate('/auth', {
        state: {
          reason: 'download_limit',
          message: 'Please log in to continue downloading resumes',
          redirectAfter: '/preview'
        }
      })
      return
    }

    setIsDownloading(true)

    try {
      const filename = `${finalResumeData.personal?.name || 'Resume'}_${selectedTemplate}.${format === 'pdf' ? 'pdf' : 'doc'}`

      if (format === 'pdf') {
        // Use enhanced PDF generator for better template support
        await generateAndDownloadEnhancedPDF(finalResumeData, selectedTemplate, isPremium, filename)
      } else {
        await generateAndDownloadWord(finalResumeData, selectedTemplate, isPremium, filename)
      }

      // Increment download count for both tracking systems
      if (!isPremium && !isPremiumNew) {
        incrementDownload() // Legacy tracking
        incrementDownloads() // New premium tracking
      }

      // Success feedback (you could add a toast notification here)
      console.log(`${format.toUpperCase()} downloaded successfully!`)

    } catch (error) {
      console.error('Download failed:', error)
      // TODO: Show error toast
      alert(`Failed to download ${format.toUpperCase()}. Please try again.`)
    } finally {
      setIsDownloading(false)
    }
  }

  const handleEdit = () => {
    navigate('/build/fresher/1')
  }

  const handleBack = () => {
    navigate('/build/fresher/5') // Go back to last step
  }

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Generating Your Resume
          </h2>
          <p className="text-gray-600">
            This will only take a moment...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Back Button & Title */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleBack}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <ArrowLeftIcon className="w-5 h-5" />
              </button>

              <div>
                <h1 className="text-xl font-semibold text-gray-900">Resume Preview</h1>
                <p className="text-sm text-gray-600">
                  Review and download your professional resume
                </p>
              </div>
            </div>

            {/* Mobile Tab Selector */}
            <div className="md:hidden flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 text-xs rounded transition-colors duration-200 ${
                  activeTab === 'preview' ? 'bg-white text-gray-900' : 'text-gray-600'
                }`}
              >
                <MonitorIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveTab('templates')}
                className={`px-3 py-1 text-xs rounded transition-colors duration-200 ${
                  activeTab === 'templates' ? 'bg-white text-gray-900' : 'text-gray-600'
                }`}
              >
                <TabletIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveTab('edit')}
                className={`px-3 py-1 text-xs rounded transition-colors duration-200 ${
                  activeTab === 'edit' ? 'bg-white text-gray-900' : 'text-gray-600'
                }`}
              >
                <EditIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveTab('ats')}
                className={`px-3 py-1 text-xs rounded transition-colors duration-200 ${
                  activeTab === 'ats' ? 'bg-white text-gray-900' : 'text-gray-600'
                }`}
              >
                <FileTextIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        {/* Desktop Layout */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {/* Left: Resume Preview */}
          <div className="col-span-2">
            <ResumePreview className="sticky top-24" />
          </div>

          {/* Right: Controls */}
          <div className="space-y-6">
            <ATSScoreCard />
            <EnhancedTemplateSelector />
            <QuickEditPanel />
          </div>
        </div>

        {/* Mobile Layout - Tabbed */}
        <div className="md:hidden">
          {activeTab === 'preview' && (
            <ResumePreview className="mb-6" />
          )}

          {activeTab === 'templates' && (
            <EnhancedTemplateSelector className="mb-6" />
          )}

          {activeTab === 'edit' && (
            <QuickEditPanel className="mb-6" />
          )}

          {activeTab === 'ats' && (
            <ATSScoreCard className="mb-6" />
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Download Counter */}
            <div className="text-sm text-gray-600">
              {isPremium ? (
                <span className="text-green-600 font-medium">Unlimited downloads</span>
              ) : (
                <span>
                  {downloadsRemaining > 0 ? (
                    <>
                      <span className="font-medium text-gray-900">{downloadsRemaining}</span>
                      <span> free download{downloadsRemaining === 1 ? '' : 's'} remaining</span>
                    </>
                  ) : (
                    <span className="text-red-600 font-medium">No free downloads left</span>
                  )}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleEdit}
                className="px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <EditIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Edit</span>
              </button>

              {/* Download Format Selector */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setDownloadFormat('pdf')}
                  className={`px-3 py-1 text-sm rounded transition-colors duration-200 ${
                    downloadFormat === 'pdf' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                  }`}
                >
                  PDF
                </button>
                <button
                  onClick={() => setDownloadFormat('word')}
                  className={`px-3 py-1 text-sm rounded transition-colors duration-200 ${
                    downloadFormat === 'word' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                  }`}
                >
                  DOC
                </button>
              </div>

              <button
                onClick={() => handleDownload(downloadFormat)}
                disabled={isDownloading || (!canDownload && !isPremium)}
                className={`
                  px-6 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2
                  ${canDownload
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }
                  ${isDownloading ? 'animate-pulse' : ''}
                `}
              >
                {downloadFormat === 'pdf' ? (
                  <DownloadIcon className="w-4 h-4" />
                ) : (
                  <FileTextIcon className="w-4 h-4" />
                )}
                {isDownloading ? (
                  <span>Generating {downloadFormat.toUpperCase()}...</span>
                ) : canDownload ? (
                  <span>Download {downloadFormat.toUpperCase()}</span>
                ) : (
                  <span>Login to Download</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom padding to account for fixed bar */}
      <div className="h-20"></div>

      {/* ATS Warning Modal */}
      {showATSWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-yellow-500" />
              <h3 className="text-lg font-semibold text-gray-900">ATS Score Warning</h3>
              <button
                onClick={() => setShowATSWarning(false)}
                className="ml-auto p-1 text-gray-400 hover:text-gray-600 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-gray-600 mb-4">
              Your resume has an ATS score of <strong>{atsScore?.score}%</strong>, which may cause issues with
              Applicant Tracking Systems. Consider improving your resume before downloading.
            </p>

            {atsScore && (
              <div className="mb-4 space-y-2">
                <h4 className="text-sm font-medium text-gray-700">Key Issues:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {atsScore.issues.slice(0, 3).map((issue, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-red-500">•</span>
                      <span>{issue.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setShowATSWarning(false)}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Fix Issues First
              </button>
              <button
                onClick={() => {
                  setShowATSWarning(false);
                  downloadFile(downloadFormat);
                }}
                className="flex-1 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
              >
                Download Anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PreviewScreen
