import { useState } from 'react'
import {
  CheckIcon,
  XIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  RefreshCwIcon
} from 'lucide-react'

function MergePreview({
  originalResume,
  updatedResume,
  selectedUpdates,
  onAccept,
  onReject,
  onModify,
  className = ''
}) {
  const [viewMode, setViewMode] = useState('changes') // changes, original, updated
  const [showOnlyChanges, setShowOnlyChanges] = useState(true)

  // Helper function to detect changes between two values
  const hasChanged = (original, updated, path = '') => {
    if (typeof original !== typeof updated) return true
    if (Array.isArray(original) && Array.isArray(updated)) {
      return JSON.stringify(original) !== JSON.stringify(updated)
    }
    if (typeof original === 'object' && original !== null && updated !== null) {
      const originalKeys = Object.keys(original)
      const updatedKeys = Object.keys(updated)
      if (originalKeys.length !== updatedKeys.length) return true
      return originalKeys.some(key => hasChanged(original[key], updated[key], `${path}.${key}`))
    }
    return original !== updated
  }

  // Get change summary
  const getChangeSummary = () => {
    const changes = []

    selectedUpdates.forEach(updateType => {
      const original = getValueByPath(originalResume, updateType)
      const updated = getValueByPath(updatedResume, updateType)

      if (hasChanged(original, updated)) {
        changes.push({
          type: updateType,
          action: getChangeAction(original, updated),
          original,
          updated
        })
      }
    })

    return changes
  }

  const getValueByPath = (obj, path) => {
    switch (path) {
      case 'contact':
        return obj?.personal || {}
      default:
        return obj?.[path]
    }
  }

  const getChangeAction = (original, updated) => {
    if (!original || (Array.isArray(original) && original.length === 0)) {
      return 'added'
    }
    if (!updated || (Array.isArray(updated) && updated.length === 0)) {
      return 'removed'
    }
    return 'modified'
  }

  const renderChangeIndicator = (hasChange, action = 'modified') => {
    if (!hasChange) return null

    const colors = {
      added: 'bg-green-100 text-green-800 border-green-200',
      modified: 'bg-blue-100 text-blue-800 border-blue-200',
      removed: 'bg-red-100 text-red-800 border-red-200'
    }

    const labels = {
      added: 'NEW',
      modified: 'UPDATED',
      removed: 'REMOVED'
    }

    return (
      <span className={`text-xs px-2 py-1 rounded-full border ${colors[action]}`}>
        {labels[action]}
      </span>
    )
  }

  const renderPersonalSection = (resume, isUpdated = false) => {
    const personal = resume?.personal || {}
    const originalPersonal = originalResume?.personal || {}
    const showChanges = isUpdated && selectedUpdates.includes('contact')

    return (
      <div className="mb-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-1">
          <h1 className="text-2xl font-bold text-gray-900">
            {personal.name || 'Your Name'}
          </h1>
          {showChanges && hasChanged(originalPersonal.name, personal.name) &&
            renderChangeIndicator(true, getChangeAction(originalPersonal.name, personal.name))
          }
        </div>

        <div className="text-gray-600 text-sm space-y-1">
          <div className="flex items-center justify-center gap-2">
            <span>{personal.email || 'email@example.com'}</span>
            {showChanges && hasChanged(originalPersonal.email, personal.email) &&
              renderChangeIndicator(true, getChangeAction(originalPersonal.email, personal.email))
            }
          </div>

          <div className="flex items-center justify-center gap-2">
            <span>{personal.phone || '+1 (555) 123-4567'}</span>
            {showChanges && hasChanged(originalPersonal.phone, personal.phone) &&
              renderChangeIndicator(true, getChangeAction(originalPersonal.phone, personal.phone))
            }
          </div>

          <div className="flex items-center justify-center gap-2">
            <span>{personal.location || 'City, State'}</span>
            {showChanges && hasChanged(originalPersonal.location, personal.location) &&
              renderChangeIndicator(true, getChangeAction(originalPersonal.location, personal.location))
            }
          </div>
        </div>
      </div>
    )
  }

  const renderSection = (title, content, sectionKey, isUpdated = false) => {
    if (!content && showOnlyChanges && !selectedUpdates.includes(sectionKey)) {
      return null
    }

    const originalContent = getValueByPath(originalResume, sectionKey)
    const showChanges = isUpdated && selectedUpdates.includes(sectionKey)
    const hasChange = showChanges && hasChanged(originalContent, content)

    if (showOnlyChanges && !hasChange && isUpdated) {
      return null
    }

    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-1">
            {title}
          </h2>
          {hasChange && renderChangeIndicator(true, getChangeAction(originalContent, content))}
        </div>

        {sectionKey === 'summary' && content && (
          <p className={`text-gray-700 text-sm leading-relaxed ${hasChange ? 'bg-blue-50 p-3 rounded border-l-4 border-blue-400' : ''}`}>
            {content}
          </p>
        )}

        {sectionKey === 'experience' && Array.isArray(content) && (
          <div className="space-y-4">
            {content.map((exp, index) => {
              const originalExp = originalContent?.[index]
              const expHasChange = hasChanged(originalExp, exp)

              return (
                <div key={index} className={`${expHasChange && hasChange ? 'bg-blue-50 p-3 rounded border-l-4 border-blue-400' : ''}`}>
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
              )
            })}
          </div>
        )}

        {sectionKey === 'education' && Array.isArray(content) && (
          <div className="space-y-3">
            {content.map((edu, index) => {
              const originalEdu = originalContent?.[index]
              const eduHasChange = hasChanged(originalEdu, edu)

              return (
                <div key={index} className={`${eduHasChange && hasChange ? 'bg-blue-50 p-3 rounded border-l-4 border-blue-400' : ''}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                      <p className="text-gray-600 text-sm">{edu.school}</p>
                    </div>
                    <span className="text-gray-500 text-sm">{edu.year}</span>
                  </div>
                  {edu.gpa && (
                    <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {sectionKey === 'skills' && content && (
          <div className={`${hasChange ? 'bg-blue-50 p-3 rounded border-l-4 border-blue-400' : ''}`}>
            <div className="space-y-3">
              {content.technical && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Technical Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {content.technical.map((skill, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {content.soft && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Soft Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {content.soft.map((skill, index) => (
                      <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {sectionKey === 'certifications' && Array.isArray(content) && content.length > 0 && (
          <div className={`space-y-3 ${hasChange ? 'bg-blue-50 p-3 rounded border-l-4 border-blue-400' : ''}`}>
            {content.map((cert, index) => (
              <div key={index}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                    <p className="text-gray-600 text-sm">{cert.issuer}</p>
                  </div>
                  <span className="text-gray-500 text-sm">{cert.date}</span>
                </div>
                {cert.credentialId && (
                  <p className="text-gray-600 text-sm">ID: {cert.credentialId}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  const renderResumeView = (resume, isUpdated = false) => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
        {isUpdated ? 'Updated Resume' : 'Original Resume'}
        {isUpdated && <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">NEW</span>}
      </h3>

      <div className="border rounded-lg p-6 bg-white shadow-sm">
        {renderPersonalSection(resume, isUpdated)}
        {renderSection('Professional Summary', resume?.summary, 'summary', isUpdated)}
        {renderSection('Work Experience', resume?.experience, 'experience', isUpdated)}
        {renderSection('Education', resume?.education, 'education', isUpdated)}
        {renderSection('Skills', resume?.skills, 'skills', isUpdated)}
        {renderSection('Certifications', resume?.certifications, 'certifications', isUpdated)}
      </div>
    </div>
  )

  const changes = getChangeSummary()

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Review Your Updates
        </h2>
        <p className="text-gray-600">
          Review the changes made to your resume and decide whether to accept them
        </p>
      </div>

      {/* Changes Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-3 flex items-center gap-2">
          <RefreshCwIcon className="w-4 h-4" />
          Changes Made ({changes.length})
        </h3>
        <ul className="space-y-2">
          {changes.map((change, index) => (
            <li key={index} className="text-sm text-blue-800 flex items-start gap-2">
              <CheckIcon className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
              <span>
                <strong>{change.type.charAt(0).toUpperCase() + change.type.slice(1)}</strong> section {change.action}
                {change.action === 'added' && ' with new information'}
                {change.action === 'modified' && ' with updated details'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* View Controls */}
      <div className="flex justify-between items-center">
        <div className="bg-gray-100 rounded-lg p-1 flex">
          {[
            { key: 'changes', label: 'Show Changes' },
            { key: 'original', label: 'Original' },
            { key: 'updated', label: 'Updated' }
          ].map((mode) => (
            <button
              key={mode.key}
              onClick={() => setViewMode(mode.key)}
              className={`
                px-4 py-2 rounded text-sm font-medium transition-all
                ${viewMode === mode.key
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
                }
              `}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowOnlyChanges(!showOnlyChanges)}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
        >
          {showOnlyChanges ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
          {showOnlyChanges ? 'Show All Sections' : 'Show Only Changes'}
        </button>
      </div>

      {/* Preview Content */}
      <div className="border rounded-lg bg-gray-50 p-6">
        {viewMode === 'changes' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {renderResumeView(originalResume, false)}
            <div className="flex items-center justify-center lg:col-span-1">
              <ArrowRightIcon className="w-8 h-8 text-gray-400" />
            </div>
            {renderResumeView(updatedResume, true)}
          </div>
        )}

        {viewMode === 'original' && (
          <div className="max-w-2xl mx-auto">
            {renderResumeView(originalResume, false)}
          </div>
        )}

        {viewMode === 'updated' && (
          <div className="max-w-2xl mx-auto">
            {renderResumeView(updatedResume, true)}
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
          Make More Changes
        </button>

        <button
          onClick={onAccept}
          className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium"
        >
          <CheckIcon className="w-4 h-4" />
          Accept Updates
        </button>
      </div>

      {/* Note */}
      <div className="text-center text-sm text-gray-500">
        You can always make additional changes or improvements later
      </div>
    </div>
  )
}

export default MergePreview