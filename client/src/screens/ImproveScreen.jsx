import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useResume } from '../context/ResumeContext'
import { useTranslation } from '../hooks/useTranslation'
import {
  ArrowLeftIcon,
  UploadIcon,
  ClockIcon,
  RefreshCwIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from 'lucide-react'
import FileUploader from '../components/FileUploader'
import UpdateSelector from '../components/UpdateSelector'
import GuidedForms from '../components/GuidedForms'
import MergePreview from '../components/MergePreview'
import usePremiumStatus from '../hooks/usePremiumStatus'

function ImproveScreen() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { finalResumeData, setFinalResumeData } = useResume()
  const { checkAccess, PREMIUM_FEATURES } = usePremiumStatus()

  const [currentStep, setCurrentStep] = useState('import') // import, updates, guided, preview
  const [importMethod, setImportMethod] = useState(null) // upload, session
  const [selectedUpdates, setSelectedUpdates] = useState([])
  const [uploadedFile, setUploadedFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState(null)
  const [updatedResumeData, setUpdatedResumeData] = useState(null)

  useEffect(() => {
    // Check if user has previous session data
    const hasSessionData = finalResumeData && Object.keys(finalResumeData).length > 0
    if (hasSessionData && !importMethod) {
      setImportMethod('session')
    }
  }, [finalResumeData, importMethod])

  const handleImportMethodSelect = (method) => {
    setImportMethod(method)
    if (method === 'session') {
      setCurrentStep('updates')
    }
  }

  const handleFileSelect = (file, fileError) => {
    setError(fileError)
    setUploadedFile(file)
  }

  const handleFileUpload = async () => {
    if (!uploadedFile) return

    // Check premium access for advanced features
    if (!checkAccess(PREMIUM_FEATURES.FORMAT_CONVERSION)) {
      navigate('/auth', {
        state: {
          reason: 'download_limit',
          message: 'Please log in to continue downloading resumes',
          redirectAfter: '/improve'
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
          name: 'John Doe',
          email: 'john.doe@email.com',
          phone: '+1 (555) 123-4567',
          location: 'New York, NY'
        },
        education: [{
          degree: 'Bachelor of Science in Computer Science',
          school: 'University of Technology',
          year: '2019',
          gpa: '3.8'
        }],
        experience: [{
          title: 'Software Developer',
          company: 'Tech Corp',
          duration: '2019-2023',
          responsibilities: [
            'Developed web applications using React and Node.js',
            'Collaborated with cross-functional teams'
          ]
        }],
        skills: {
          technical: ['javascript', 'react', 'nodejs'],
          soft: ['communication', 'teamwork']
        }
      }

      setFinalResumeData(mockResumeData)
      setCurrentStep('updates')

    } catch (err) {
      setError('Upload failed. Please try again.')
      console.error('Upload error:', err)
    } finally {
      setUploading(false)
    }
  }

  const handleUpdateSelection = (updates) => {
    setSelectedUpdates(updates)
  }

  const handleContinueToGuided = () => {
    if (selectedUpdates.length > 0) {
      setCurrentStep('guided')
    }
  }

  const handleGuidedDataUpdate = (newData) => {
    // Merge the new data with existing resume data
    const mergedData = { ...finalResumeData }

    Object.keys(newData).forEach(updateType => {
      switch (updateType) {
        case 'contact':
          mergedData.personal = { ...mergedData.personal, ...newData[updateType] }
          break
        default:
          mergedData[updateType] = newData[updateType]
          break
      }
    })

    setUpdatedResumeData(mergedData)
  }

  const handleGuidedComplete = () => {
    setCurrentStep('preview')
  }

  const handlePreviewAccept = () => {
    // Update the final resume data and navigate to preview
    setFinalResumeData(updatedResumeData)
    navigate('/preview')
  }

  const handlePreviewReject = () => {
    // Go back to guided forms
    setCurrentStep('guided')
  }

  const handlePreviewModify = () => {
    // Go back to update selection
    setCurrentStep('updates')
  }

  const handleBack = () => {
    if (currentStep === 'updates') {
      setCurrentStep('import')
      setImportMethod(null)
    } else if (currentStep === 'guided') {
      setCurrentStep('updates')
    } else if (currentStep === 'preview') {
      setCurrentStep('guided')
    } else {
      navigate('/language')
    }
  }

  const renderImportStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Import Your Existing Resume
        </h1>
        <p className="text-gray-600">
          Choose how you'd like to import your current resume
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
        {finalResumeData && (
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
                <h3 className="font-semibold text-gray-900">Continue from Previous Session</h3>
                <p className="text-sm text-gray-600">
                  Use your previously created resume: {finalResumeData?.personal?.name || 'Unnamed Resume'}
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

      {/* Continue Button for Session */}
      {importMethod === 'session' && (
        <button
          onClick={() => setCurrentStep('updates')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center gap-2"
        >
          Continue with Current Resume
          <ArrowRightIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  )

  const renderUpdatesStep = () => (
    <div className="space-y-6">
      <UpdateSelector
        selectedUpdates={selectedUpdates}
        onSelectionChange={handleUpdateSelection}
        onContinue={handleContinueToGuided}
      />
    </div>
  )

  const renderGuidedStep = () => (
    <div className="space-y-6">
      <GuidedForms
        selectedUpdates={selectedUpdates}
        resumeData={finalResumeData}
        onDataUpdate={handleGuidedDataUpdate}
        onComplete={handleGuidedComplete}
      />
    </div>
  )

  const renderPreviewStep = () => {
    if (!updatedResumeData) {
      return (
        <div className="text-center space-y-6">
          <RefreshCwIcon className="w-16 h-16 text-blue-600 mx-auto animate-spin" />
          <h2 className="text-xl font-semibold text-gray-900">
            Preparing Preview
          </h2>
          <p className="text-gray-600">
            Generating your updated resume...
          </p>
        </div>
      )
    }

    return (
      <MergePreview
        originalResume={finalResumeData}
        updatedResume={updatedResumeData}
        selectedUpdates={selectedUpdates}
        onAccept={handlePreviewAccept}
        onReject={handlePreviewReject}
        onModify={handlePreviewModify}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={handleBack}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Improve Resume</h1>
            <p className="text-gray-600">Update your existing resume with new information</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8 px-4">
          {[
            { key: 'import', label: 'Import' },
            { key: 'updates', label: 'Updates' },
            { key: 'guided', label: 'Add Info' },
            { key: 'preview', label: 'Preview' }
          ].map((step, index) => (
            <div key={step.key} className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${currentStep === step.key
                  ? 'bg-blue-600 text-white'
                  : index < ['import', 'updates', 'guided', 'preview'].indexOf(currentStep)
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
          {currentStep === 'updates' && renderUpdatesStep()}
          {currentStep === 'guided' && renderGuidedStep()}
          {currentStep === 'preview' && renderPreviewStep()}
        </div>
      </div>
    </div>
  )
}

export default ImproveScreen
