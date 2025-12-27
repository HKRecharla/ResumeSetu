import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFlow } from '../context/FlowContext'
import { useTranslation } from '../hooks/useTranslation'
import FileUploader from '../components/FileUploader'
import { ArrowLeft, Info } from 'lucide-react'

function UploadScreen() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState(null)

  const handleFileSelect = (selectedFile, fileError) => {
    setError(fileError)

    if (selectedFile) {
      setFile(selectedFile)
      setError(null)
    } else {
      setFile(null)
    }
  }

  const handleFileRemove = () => {
    setFile(null)
    setError(null)
    setUploadProgress(0)
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    setError(null)

    try {
      // Create form data for file upload
      const formData = new FormData()
      formData.append('resume', file)

      // Simulate initial progress
      setUploadProgress(10)

      // Upload to server
      const response = await fetch('http://localhost:3001/api/parse-resume', {
        method: 'POST',
        body: formData
      })

      setUploadProgress(50)

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const result = await response.json()
      setUploadProgress(100)

      if (result.success) {
        // Store parsed data for analysis
        sessionStorage.setItem('uploadedResume', JSON.stringify({
          name: file.name,
          size: file.size,
          type: file.type,
          uploadedAt: new Date().toISOString()
        }))

        sessionStorage.setItem('parsedResumeData', JSON.stringify({
          extractedText: result.extractedText,
          sections: result.sections,
          metadata: result.metadata
        }))

        // Small delay to show completion
        await new Promise(resolve => setTimeout(resolve, 500))

        // Navigate to analysis screen
        navigate('/fix/analysis')
      } else {
        throw new Error(result.error || 'Failed to parse resume')
      }

    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.')
      console.error('Upload error:', err)
    } finally {
      setUploading(false)
    }
  }

  const readFileContent = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        resolve(e.target.result)
      }

      reader.onerror = (e) => {
        reject(e)
      }

      // For text files, read as text
      if (file.type === 'text/plain') {
        reader.readAsText(file)
      } else {
        // For PDF/DOC files, we'll handle parsing on the server
        // For now, just store the file reference
        resolve(null)
      }
    })
  }

  const handleBack = () => {
    navigate('/language')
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
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Fix My Resume</h1>
            <p className="text-gray-600">Upload your existing resume for analysis and improvements</p>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-2">What we'll do with your resume:</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Extract and analyze your content</li>
                <li>• Identify grammar and formatting issues</li>
                <li>• Suggest improvements for weak bullet points</li>
                <li>• Check for missing sections</li>
                <li>• Provide side-by-side before/after comparisons</li>
              </ul>
            </div>
          </div>
        </div>

        {/* File Uploader */}
        <div className="mb-6">
          <FileUploader
            file={file}
            onFileSelect={handleFileSelect}
            onFileRemove={handleFileRemove}
            uploading={uploading}
            uploadProgress={uploadProgress}
            error={error}
          />
        </div>

        {/* Privacy Notice */}
        <div className="bg-gray-100 rounded-lg p-4 mb-6">
          <h4 className="font-medium text-gray-900 mb-2">🔒 Privacy & Security</h4>
          <p className="text-sm text-gray-600">
            Your resume is processed securely and temporarily. We don't store your personal information
            or share your resume with third parties. All data is deleted after processing.
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className={`
            w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200
            ${file && !uploading
              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          {uploading ? 'Uploading...' : 'Analyze My Resume'}
        </button>

        {/* Upload Tips */}
        <div className="mt-8 text-center">
          <h4 className="font-medium text-gray-900 mb-3">For best results:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>Upload your most recent resume</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>Ensure text is readable (not scanned images)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>Use standard section headers</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>Include contact information</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UploadScreen
