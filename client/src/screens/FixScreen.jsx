import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from '../hooks/useTranslation'
import { Check, X, Edit2, ArrowRight } from 'lucide-react'

// Mock suggestions for demo
const mockSuggestions = [
  {
    id: 1,
    type: 'grammar',
    original: 'I was responsible for managing team',
    improved: 'Managed cross-functional team operations',
    accepted: null
  },
  {
    id: 2,
    type: 'weak',
    original: 'Did various tasks',
    improved: 'Executed diverse responsibilities including client communication and project coordination',
    accepted: null
  },
  {
    id: 3,
    type: 'format',
    original: 'Skills: MS Office, Excel, Communication skills',
    improved: 'Technical Skills: MS Office, Advanced Excel | Soft Skills: Communication, Team Collaboration',
    accepted: null
  }
]

function FixScreen() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [suggestions, setSuggestions] = useState(mockSuggestions)

  const handleAccept = (id) => {
    setSuggestions(prev => 
      prev.map(s => s.id === id ? { ...s, accepted: true } : s)
    )
  }

  const handleReject = (id) => {
    setSuggestions(prev => 
      prev.map(s => s.id === id ? { ...s, accepted: false } : s)
    )
  }

  const acceptedCount = suggestions.filter(s => s.accepted === true).length
  const totalCount = suggestions.length

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Review Suggestions
          </h1>
          <p className="text-gray-600">
            We found {totalCount} improvements for your resume
          </p>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{acceptedCount} / {totalCount} accepted</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-bar-fill bg-green-500"
              style={{ width: `${(acceptedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>

        {/* Suggestions */}
        <div className="space-y-4">
          {suggestions.map((suggestion) => (
            <div 
              key={suggestion.id}
              className={`
                bg-white rounded-lg p-5 shadow-sm border-2 transition-colors
                ${suggestion.accepted === true ? 'border-green-200 bg-green-50' : ''}
                ${suggestion.accepted === false ? 'border-gray-200 opacity-50' : ''}
                ${suggestion.accepted === null ? 'border-gray-100' : ''}
              `}
            >
              {/* Type Badge */}
              <div className="mb-3">
                <span className={`
                  text-xs font-medium px-2 py-1 rounded
                  ${suggestion.type === 'grammar' ? 'bg-red-100 text-red-700' : ''}
                  ${suggestion.type === 'weak' ? 'bg-yellow-100 text-yellow-700' : ''}
                  ${suggestion.type === 'format' ? 'bg-blue-100 text-blue-700' : ''}
                `}>
                  {suggestion.type === 'grammar' && '⚠️ Grammar Issue'}
                  {suggestion.type === 'weak' && '📝 Weak Bullet'}
                  {suggestion.type === 'format' && '🎨 Formatting'}
                </span>
              </div>

              {/* Original */}
              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-1">Original:</p>
                <p className="text-gray-600 line-through">{suggestion.original}</p>
              </div>

              {/* Improved */}
              <div className="mb-4">
                <p className="text-xs text-green-600 mb-1">Suggested:</p>
                <p className="text-gray-900 font-medium">{suggestion.improved}</p>
              </div>

              {/* Actions */}
              {suggestion.accepted === null && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAccept(suggestion.id)}
                    className="flex-1 py-2 bg-green-100 text-green-700 rounded-lg font-medium hover:bg-green-200 flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Accept
                  </button>
                  <button
                    onClick={() => handleReject(suggestion.id)}
                    className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Reject
                  </button>
                  <button className="py-2 px-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {suggestion.accepted !== null && (
                <p className="text-sm text-gray-500">
                  {suggestion.accepted ? '✓ Accepted' : '✗ Rejected'}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <button
          onClick={() => navigate('/preview')}
          className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
        >
          Continue to Preview
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default FixScreen
