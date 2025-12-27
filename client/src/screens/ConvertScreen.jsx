import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useResume } from '../context/ResumeContext'
import { useUser } from '../context/UserContext'
import { useTranslation } from '../hooks/useTranslation'
import {
  ArrowLeft as ArrowLeftIcon,
  ArrowRight as ArrowRightIcon,
  Lock as LockIcon,
  Upload as UploadIcon,
  Clock as ClockIcon,
  RefreshCw as RefreshCwIcon,
  CheckCircle as CheckCircleIcon,
  Zap as ZapIcon,
  Star as StarIcon
} from 'lucide-react'
import FileUploader from '../components/FileUploader'
import ConversionPreview from '../components/ConversionPreview'
import { expandToTwoPage, shouldExpand } from '../services/resumeExpander'
import { condenseToOnePage, shouldCondense } from '../services/resumeCondenser'
import usePremiumStatus from '../hooks/usePremiumStatus'

function ConvertScreen() {
  const navigate = useNavigate()
  const { isPremium } = useUser()
  const { t } = useTranslation()
  const { finalResumeData, setFinalResumeData } = useResume()
  const { checkAccess, PREMIUM_FEATURES } = usePremiumStatus()

  const [currentStep, setCurrentStep] = useState('import') // import, selection, converting, preview
  const [importMethod, setImportMethod] = useState(null) // upload, session
  const [selectedConversion, setSelectedConversion] = useState(null)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState(null)
  const [originalResume, setOriginalResume] = useState(null)
  const [convertedResume, setConvertedResume] = useState(null)
  const [converting, setConverting] = useState(false)

  useEffect(() => {
    // Check if user has previous session data
    if (finalResumeData && Object.keys(finalResumeData).length > 0) {
      setOriginalResume(finalResumeData)
      if (!importMethod) {
        setImportMethod('session')
        setCurrentStep('selection')
      }
    }
  }, [finalResumeData, importMethod])

  const conversions = [
    {
      id: 'one_to_two',
      label: 'One-page → Two-page',
      desc: 'Expand content with more details and additional sections',
      recommended: originalResume && shouldExpand(originalResume),
      icon: ZapIcon
    },
    {
      id: 'two_to_one',
      label: 'Two-page → One-page',
      desc: 'Condense to essential information for quick review',
      recommended: originalResume && shouldCondense(originalResume),
      icon: ZapIcon
    },
    {
      id: 'simple_to_pro',
      label: 'Simple → Professional',
      desc: 'Enhance formatting and visual hierarchy',
      recommended: false,
      icon: StarIcon
    },
    {
      id: 'pro_to_ats',
      label: 'Professional → ATS-friendly',
      desc: 'Optimize formatting for applicant tracking systems',
      recommended: false,
      icon: StarIcon
    }
  ]

  const handleImportMethodSelect = (method) => {
    setImportMethod(method)
    if (method === 'session' && originalResume) {
      setCurrentStep('selection')
    }
  }

  const handleFileSelect = (file, fileError) => {
    setError(fileError)
    setUploadedFile(file)
  }

  const handleFileUpload = async () => {
    if (!uploadedFile) return

    // Check premium access for format conversion
    if (!checkAccess(PREMIUM_FEATURES.FORMAT_CONVERSION)) {
      navigate('/auth', {
        state: {
          reason: 'download_limit',
          message: 'Please log in to continue downloading resumes',
          redirectAfter: '/convert'
        }
      })
      return
    }

    setUploading(true)
    setError(null)

    try {
      // Simulate upload and parsing
      for (let i = 0; i <= 100; i += 10) {
        setUploadProgress(i)
        await new Promise(resolve => setTimeout(resolve, 100))
      }

      // Mock parsed resume data
      const mockResumeData = {
        personal: {
          name: 'Jane Smith',
          email: 'jane.smith@email.com',
          phone: '+1 (555) 987-6543',
          location: 'San Francisco, CA'
        },
        summary: 'Experienced software engineer with a passion for building scalable web applications.',
        education: [{
          degree: 'Master of Science in Computer Science',
          school: 'Stanford University',
          year: '2020',
          gpa: '3.9'
        }],
        experience: [{
          title: 'Senior Software Engineer',
          company: 'Tech Innovations Inc',
          duration: '2020-Present',
          responsibilities: [
            'Led development of microservices architecture',
            'Managed team of 5 junior developers',
            'Improved system performance by 40%'
          ]
        }],
        skills: {
          technical: ['React', 'Node.js', 'Python', 'AWS', 'Docker'],
          soft: ['Leadership', 'Communication', 'Problem Solving']
        }
      }

      setOriginalResume(mockResumeData)
      setCurrentStep('selection')

    } catch (err) {
      setError('Upload failed. Please try again.')
      console.error('Upload error:', err)
    } finally {
      setUploading(false)
    }
  }

  const handleConversionSelect = (conversionId) => {
    setSelectedConversion(conversionId)
  }

  const handleStartConversion = async () => {
    if (!selectedConversion || !originalResume) return

    setCurrentStep('converting')
    setConverting(true)

    try {
      // Simulate conversion process
      await new Promise(resolve => setTimeout(resolve, 2000))

      let converted = null

      switch (selectedConversion) {
        case 'one_to_two':
          converted = expandToTwoPage(originalResume)
          break
        case 'two_to_one':
          converted = condenseToOnePage(originalResume)
          break
        case 'simple_to_pro':
          converted = {
            ...originalResume,
            format: 'professional',
            styling: 'enhanced'
          }
          break
        case 'pro_to_ats':
          converted = {
            ...originalResume,
            format: 'ats-optimized',
            styling: 'simple'
          }
          break
        default:
          converted = originalResume
      }

      setConvertedResume(converted)
      setCurrentStep('preview')

    } catch (err) {
      setError('Conversion failed. Please try again.')
      console.error('Conversion error:', err)
    } finally {
      setConverting(false)
    }
  }

  const handleAcceptConversion = () => {
    setFinalResumeData(convertedResume)
    navigate('/preview', {
      state: { conversionSuccess: true }
    })
  }

  const handleRejectConversion = () => {
    setCurrentStep('selection')
    setConvertedResume(null)
    setSelectedConversion(null)
  }

  const handleModifyConversion = () => {
    setCurrentStep('selection')
  }

  const handleBack = () => {
    if (currentStep === 'selection') {
      setCurrentStep('import')
      setImportMethod(null)
    } else if (currentStep === 'converting' || currentStep === 'preview') {
      setCurrentStep('selection')
    } else {
      navigate('/language')
    }
  }

  const renderImportStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Import Resume to Convert
        </h1>
        <p className="text-gray-600">
          Choose your current resume to convert to a different format
        </p>
      </div>


      {/* Import Options */}
      <div className="space-y-4">
        {/* Upload File */}
        <div
          onClick={() => handleImportMethodSelect('upload')}
          className={`
            border rounded-xl p-6 cursor-pointer transition-all duration-200
            ${importMethod === 'upload'
              ? 'border-blue-500 bg-blue-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
            }
          `}
        >
          <div className="flex items-center gap-4">
            <div className={`
              w-12 h-12 rounded-xl flex items-center justify-center
              ${importMethod === 'upload'
                ? 'bg-blue-100 text-blue-600'
                : 'bg-gray-100 text-gray-600'
              }
            `}>
              <UploadIcon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Upload Resume File</h3>
              <p className="text-sm text-gray-600">
                Upload your current resume (PDF, DOCX, TXT)
              </p>
            </div>
          </div>
        </div>

        {/* Continue from Session */}
        {originalResume && (
          <div
            onClick={() => handleImportMethodSelect('session')}
            className={`
              border rounded-xl p-6 cursor-pointer transition-all duration-200
              ${importMethod === 'session'
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
              }
            `}
          >
            <div className="flex items-center gap-4">
              <div className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                ${importMethod === 'session'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-gray-100 text-gray-600'
                }
              `}>
                <ClockIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Use Current Resume</h3>
                <p className="text-sm text-gray-600">
                  Convert your current resume: {originalResume?.personal?.name || 'Unnamed Resume'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* File Upload Section */}
      {importMethod === 'upload' && (
        <div className="space-y-4">
          <FileUploader
            file={uploadedFile}
            onFileSelect={handleFileSelect}
            onFileRemove={() => setUploadedFile(null)}
            uploading={uploading}
            uploadProgress={uploadProgress}
            error={error}
          />

          <button
            onClick={handleFileUpload}
            disabled={!uploadedFile || uploading}
            className={`
              w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200
              ${uploadedFile && !uploading
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {uploading ? 'Processing...' : 'Import Resume'}
          </button>
        </div>
      )}
    </div>
  )

  const renderSelectionStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Choose Conversion Type
        </h1>
        <p className="text-gray-600">
          Select how you'd like to transform your resume format
        </p>
      </div>

      {/* Conversion Options */}
      <div className="space-y-3">
        {conversions.map((conversion) => {
          const Icon = conversion.icon
          const isSelected = selectedConversion === conversion.id

          return (
            <div
              key={conversion.id}
              onClick={() => handleConversionSelect(conversion.id)}
              className={`
                relative border rounded-xl p-4 cursor-pointer transition-all duration-200
                ${isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }
              `}
            >
              <div className="flex items-center gap-4">
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center
                  ${isSelected
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600'
                  }
                `}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">
                      {conversion.label}
                    </h3>
                    {conversion.recommended && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{conversion.desc}</p>
                </div>

                {/* Selection indicator */}
                <div className={`
                  w-5 h-5 rounded-full border-2 flex items-center justify-center
                  ${isSelected
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                  }
                `}>
                  {isSelected && (
                    <CheckCircleIcon className="w-3 h-3 text-white" />
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Continue Button */}
      <button
        onClick={handleStartConversion}
        disabled={!selectedConversion}
        className={`
          w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2
          ${selectedConversion
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }
        `}
      >
        {selectedConversion ? 'Start Conversion' : 'Select conversion type'}
        <ArrowRightIcon className="w-4 h-4" />
      </button>
    </div>
  )

  const renderConvertingStep = () => (
    <div className="text-center space-y-6">
      <RefreshCwIcon className="w-16 h-16 text-blue-600 mx-auto animate-spin" />
      <h2 className="text-xl font-semibold text-gray-900">
        Converting Your Resume
      </h2>
      <p className="text-gray-600">
        Please wait while we transform your resume format...
      </p>
      <div className="bg-blue-50 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          {selectedConversion === 'one_to_two' && 'Expanding content with additional details...'}
          {selectedConversion === 'two_to_one' && 'Condensing to essential information...'}
          {selectedConversion === 'simple_to_pro' && 'Enhancing professional formatting...'}
          {selectedConversion === 'pro_to_ats' && 'Optimizing for ATS systems...'}
        </p>
      </div>
    </div>
  )

  const renderPreviewStep = () => (
    <div className="space-y-6">
      <ConversionPreview
        originalResume={originalResume}
        convertedResume={convertedResume}
        conversionType={selectedConversion}
        onAccept={handleAcceptConversion}
        onReject={handleRejectConversion}
        onModify={handleModifyConversion}
      />
    </div>
  )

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
            <h1 className="text-2xl font-semibold text-gray-900">Convert Resume Format</h1>
            <p className="text-gray-600">Transform your resume to different formats and styles</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8 px-4">
          {[
            { key: 'import', label: 'Import' },
            { key: 'selection', label: 'Select Format' },
            { key: 'converting', label: 'Converting' },
            { key: 'preview', label: 'Preview' }
          ].map((step, index) => (
            <div key={step.key} className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${currentStep === step.key
                  ? 'bg-blue-600 text-white'
                  : index < ['import', 'selection', 'converting', 'preview'].indexOf(currentStep)
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }
              `}>
                {index + 1}
              </div>
              <span className="ml-2 text-sm text-gray-600">{step.label}</span>
              {index < 3 && (
                <div className="w-12 h-0.5 bg-gray-200 ml-4" />
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          {currentStep === 'import' && renderImportStep()}
          {currentStep === 'selection' && renderSelectionStep()}
          {currentStep === 'converting' && renderConvertingStep()}
          {currentStep === 'preview' && renderPreviewStep()}
        </div>
      </div>
    </div>
  )
}

export default ConvertScreen