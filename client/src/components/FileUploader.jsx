import { useState, useRef } from 'react'
import { Upload, File, X, Check } from 'lucide-react'

const ACCEPTED_FILE_TYPES = {
  'application/pdf': ['.pdf'],
  'application/msword': ['.doc'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'text/plain': ['.txt']
}

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB

function FileUploader({
  onFileSelect,
  onFileRemove,
  file = null,
  uploading = false,
  uploadProgress = 0,
  error = null,
  className = ''
}) {
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  const validateFile = (file) => {
    // Check file type
    const isValidType = Object.keys(ACCEPTED_FILE_TYPES).includes(file.type) ||
                       Object.values(ACCEPTED_FILE_TYPES).flat().some(ext => file.name.toLowerCase().endsWith(ext))

    if (!isValidType) {
      return 'Please upload a PDF, DOC, DOCX, or TXT file'
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return 'File size must be less than 5MB'
    }

    return null
  }

  const handleFile = (selectedFile) => {
    const validationError = validateFile(selectedFile)

    if (validationError) {
      onFileSelect(null, validationError)
      return
    }

    onFileSelect(selectedFile, null)
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const openFilePicker = () => {
    fileInputRef.current?.click()
  }

  const removeFile = () => {
    onFileRemove()
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileIcon = (fileName) => {
    const ext = fileName.split('.').pop()?.toLowerCase()
    switch (ext) {
      case 'pdf':
        return '📄'
      case 'doc':
      case 'docx':
        return '📝'
      case 'txt':
        return '📃'
      default:
        return '📄'
    }
  }

  return (
    <div className={className}>
      <input
        ref={fileInputRef}
        type="file"
        accept={Object.keys(ACCEPTED_FILE_TYPES).concat(Object.values(ACCEPTED_FILE_TYPES).flat()).join(',')}
        onChange={handleFileSelect}
        className="hidden"
      />

      {!file ? (
        // Upload Zone
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={openFilePicker}
          className={`
            border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200
            ${dragActive
              ? 'border-blue-500 bg-blue-50'
              : error
                ? 'border-red-300 bg-red-50'
                : 'border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100'
            }
          `}
        >
          <div className="flex flex-col items-center">
            <div className={`
              w-12 h-12 rounded-full flex items-center justify-center mb-4
              ${dragActive ? 'bg-blue-100' : error ? 'bg-red-100' : 'bg-gray-100'}
            `}>
              <Upload className={`
                w-6 h-6
                ${dragActive ? 'text-blue-600' : error ? 'text-red-600' : 'text-gray-600'}
              `} />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {dragActive ? 'Drop your file here' : 'Upload your resume'}
            </h3>

            <p className="text-gray-600 mb-4">
              Drag and drop your file here, or click to browse
            </p>

            <div className="text-sm text-gray-500">
              <div className="font-medium mb-1">Supported formats:</div>
              <div>PDF, DOC, DOCX, TXT (max 5MB)</div>
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
          </div>
        </div>
      ) : (
        // File Selected
        <div className="border rounded-xl p-6 bg-white">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="text-3xl">{getFileIcon(file.name)}</div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-gray-900 truncate">
                  {file.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {formatFileSize(file.size)}
                </p>

                {uploading && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Uploading...</span>
                      <span className="text-gray-600">{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {!uploading && !error && (
                  <div className="flex items-center gap-2 mt-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-green-600 text-sm">File ready to upload</span>
                  </div>
                )}

                {error && (
                  <div className="mt-2 text-red-600 text-sm">
                    {error}
                  </div>
                )}
              </div>
            </div>

            {!uploading && (
              <button
                onClick={removeFile}
                className="p-2 text-gray-400 hover:text-red-600 transition-colors duration-200"
                title="Remove file"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {!uploading && (
            <div className="mt-4 pt-4 border-t">
              <button
                onClick={openFilePicker}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Choose different file
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default FileUploader