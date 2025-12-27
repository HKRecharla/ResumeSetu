import { useState } from 'react'
import {
  ArrowRightIcon,
  CheckIcon,
  XIcon,
  RefreshCwIcon,
  ZoomInIcon,
  ZoomOutIcon
} from 'lucide-react'

function ConversionPreview({
  originalResume,
  convertedResume,
  conversionType,
  onAccept,
  onReject,
  onModify,
  className = ''
}) {
  const [viewMode, setViewMode] = useState('side-by-side') // side-by-side, original, converted

  const getConversionDescription = (type) => {
    const descriptions = {
      'one_to_two': {
        title: 'One-page → Two-page Expansion',
        changes: [
          'Expanded bullet points with more detail',
          'Added optional sections (hobbies, languages)',
          'Increased spacing for better readability',
          'Included more comprehensive work descriptions'
        ]
      },
      'two_to_one': {
        title: 'Two-page → One-page Condensation',
        changes: [
          'Prioritized recent and relevant experience',
          'Condensed bullet points to essential information',
          'Removed optional sections to save space',
          'Optimized layout for single-page format'
        ]
      },
      'simple_to_pro': {
        title: 'Simple → Professional Style',
        changes: [
          'Enhanced visual hierarchy and typography',
          'Added professional color scheme',
          'Improved section spacing and organization',
          'Enhanced bullet point formatting'
        ]
      },
      'pro_to_ats': {
        title: 'Professional → ATS-Optimized',
        changes: [
          'Simplified formatting for better parsing',
          'Removed complex graphics and styling',
          'Optimized keywords for ATS systems',
          'Used standard section headers'
        ]
      }
    }

    return descriptions[type] || {
      title: 'Format Conversion',
      changes: ['Applied format transformation']
    }
  }

  const conversionInfo = getConversionDescription(conversionType)

  const renderResumePreview = (resume, title, isOriginal = false) => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
        {title}
        {!isOriginal && <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">NEW</span>}
      </h3>

      <div className={`
        border rounded-lg p-6 bg-white shadow-sm
        ${isOriginal ? 'border-gray-200' : 'border-green-200 bg-green-50'}
      `}>
        {/* Header Section */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {resume?.personal?.name || 'Your Name'}
          </h1>
          <div className="text-gray-600 text-sm space-y-1">
            <div>{resume?.personal?.email || 'email@example.com'}</div>
            <div>{resume?.personal?.phone || '+1 (555) 123-4567'}</div>
            <div>{resume?.personal?.location || 'City, State'}</div>
          </div>
        </div>

        {/* Professional Summary */}
        {resume?.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-200 pb-1">
              Professional Summary
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              {resume.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {resume?.experience && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
              Work Experience
            </h2>
            {resume.experience.map((exp, index) => (
              <div key={index} className="mb-4 last:mb-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                    <p className="text-gray-600 text-sm">{exp.company}</p>
                  </div>
                  <span className="text-gray-500 text-sm">{exp.duration}</span>
                </div>
                {exp.responsibilities && (
                  <ul className="space-y-1 ml-4">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="text-gray-700 text-sm flex items-start gap-2">
                        <span className="text-gray-400 mt-1.5 text-xs">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {resume?.education && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
              Education
            </h2>
            {resume.education.map((edu, index) => (
              <div key={index} className="mb-2 last:mb-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-600 text-sm">{edu.school}</p>
                  </div>
                  <span className="text-gray-500 text-sm">{edu.year}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {resume?.skills && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {[...(resume.skills.technical || []), ...(resume.skills.soft || [])].map((skill, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {conversionInfo.title}
        </h2>
        <p className="text-gray-600">
          Review the changes and decide whether to accept this conversion
        </p>
      </div>

      {/* Changes Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-3 flex items-center gap-2">
          <RefreshCwIcon className="w-4 h-4" />
          What Changed
        </h3>
        <ul className="space-y-2">
          {conversionInfo.changes.map((change, index) => (
            <li key={index} className="text-sm text-blue-800 flex items-start gap-2">
              <CheckIcon className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
              <span>{change}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* View Mode Toggle */}
      <div className="flex justify-center">
        <div className="bg-gray-100 rounded-lg p-1 flex">
          {[
            { key: 'side-by-side', label: 'Side by Side', icon: ArrowRightIcon },
            { key: 'original', label: 'Original', icon: ZoomOutIcon },
            { key: 'converted', label: 'Converted', icon: ZoomInIcon }
          ].map((mode) => (
            <button
              key={mode.key}
              onClick={() => setViewMode(mode.key)}
              className={`
                px-4 py-2 rounded text-sm font-medium transition-all flex items-center gap-2
                ${viewMode === mode.key
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
                }
              `}
            >
              <mode.icon className="w-4 h-4" />
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preview Content */}
      <div className="border rounded-lg bg-gray-50 p-6">
        {viewMode === 'side-by-side' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {renderResumePreview(originalResume, 'Original Resume', true)}
            {renderResumePreview(convertedResume, 'Converted Resume', false)}
          </div>
        )}

        {viewMode === 'original' && (
          <div className="max-w-2xl mx-auto">
            {renderResumePreview(originalResume, 'Original Resume', true)}
          </div>
        )}

        {viewMode === 'converted' && (
          <div className="max-w-2xl mx-auto">
            {renderResumePreview(convertedResume, 'Converted Resume', false)}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={onReject}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium"
        >
          <XIcon className="w-4 h-4" />
          Keep Original
        </button>

        <button
          onClick={onModify}
          className="flex-1 flex items-center justify-center gap-2 bg-blue-100 text-blue-700 py-3 px-6 rounded-lg hover:bg-blue-200 transition-colors duration-200 font-medium"
        >
          <RefreshCwIcon className="w-4 h-4" />
          Modify Conversion
        </button>

        <button
          onClick={onAccept}
          className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium"
        >
          <CheckIcon className="w-4 h-4" />
          Accept Changes
        </button>
      </div>

      {/* Note */}
      <div className="text-center text-sm text-gray-500">
        You can always convert back or try different conversion options later
      </div>
    </div>
  )
}

export default ConversionPreview