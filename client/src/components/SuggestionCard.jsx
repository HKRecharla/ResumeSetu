import { useState } from 'react'
import { Check, X, AlertTriangle, Info, Edit, Crown } from 'lucide-react'

const SEVERITY_COLORS = {
  high: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    icon: 'text-red-600',
    badge: 'bg-red-100 text-red-800'
  },
  medium: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    icon: 'text-yellow-600',
    badge: 'bg-yellow-100 text-yellow-800'
  },
  low: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    icon: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-800'
  }
}

const TYPE_LABELS = {
  grammar: 'Grammar',
  weak_action: 'Weak Action Verb',
  passive_voice: 'Passive Voice',
  personal_pronoun: 'Personal Pronoun',
  missing_punctuation: 'Punctuation',
  redundant_words: 'Redundant Words',
  missing_metrics: 'Missing Metrics',
  too_short: 'Too Brief',
  vague_quantifier: 'Vague Language',
  missing_section: 'Missing Section'
}

function SuggestionCard({
  suggestion,
  onAccept,
  onReject,
  onEdit,
  accepted = false,
  rejected = false,
  className = ''
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState(suggestion.improved || '')

  const severityConfig = SEVERITY_COLORS[suggestion.severity] || SEVERITY_COLORS.medium

  const handleAccept = () => {
    // Check if this is a premium upgrade prompt
    if (suggestion.isPremiumPrompt) {
      if (onEdit) {
        onEdit(suggestion.id) // Use onEdit for upgrade navigation
      }
      return
    }

    onAccept(suggestion.id, isEditing ? editedText : suggestion.improved)
    setIsEditing(false)
  }

  const handleEdit = () => {
    if (isEditing) {
      setEditedText(suggestion.improved || '')
      setIsEditing(false)
    } else {
      setIsEditing(true)
    }
  }

  const handleSaveEdit = () => {
    onAccept(suggestion.id, editedText)
    setIsEditing(false)
  }

  // Special styling for premium prompts
  const isPremiumPrompt = suggestion.isPremiumPrompt

  return (
    <div className={`
      border rounded-lg p-4 transition-all duration-200
      ${isPremiumPrompt
        ? 'border-2 border-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50'
        : `${severityConfig.bg} ${severityConfig.border}`
      }
      ${className}
    `}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className={`w-4 h-4 ${severityConfig.icon}`} />
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${severityConfig.badge}`}>
            {TYPE_LABELS[suggestion.type] || suggestion.type}
          </span>
          <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${severityConfig.badge}`}>
            {suggestion.severity}
          </span>
        </div>

        {suggestion.section && (
          <span className="text-xs text-gray-500 font-medium">
            {suggestion.section}
          </span>
        )}
      </div>

      {/* Description */}
      {suggestion.description && (
        <div className="mb-3 flex items-start gap-2">
          <Info className="w-4 h-4 text-gray-400 mt-0.5" />
          <p className="text-sm text-gray-600">{suggestion.description}</p>
        </div>
      )}

      {/* Original Text */}
      {suggestion.original && (
        <div className="mb-3">
          <h4 className="text-sm font-medium text-gray-700 mb-1">Original:</h4>
          <div className="bg-red-50 border border-red-200 rounded p-3">
            <p className="text-sm text-gray-800">{suggestion.original}</p>
          </div>
        </div>
      )}

      {/* Improved Text */}
      {(suggestion.improved || isEditing) && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-sm font-medium text-gray-700">Suggested:</h4>
            {!accepted && !rejected && (
              <button
                onClick={handleEdit}
                className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                <Edit className="w-3 h-3" />
                {isEditing ? 'Cancel' : 'Edit'}
              </button>
            )}
          </div>

          <div className="bg-green-50 border border-green-200 rounded p-3">
            {isEditing ? (
              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                className="w-full text-sm bg-white border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows={3}
                placeholder="Enter your improved version..."
              />
            ) : (
              <p className="text-sm text-gray-800">
                {editedText || suggestion.improved}
              </p>
            )}
          </div>

          {isEditing && (
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleSaveEdit}
                className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="text-xs bg-gray-300 text-gray-700 px-3 py-1 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      )}

      {/* Context */}
      {suggestion.context && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-1">Context:</h4>
          <div className="bg-gray-100 rounded p-2">
            <p className="text-xs text-gray-600 font-mono">{suggestion.context}</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {!accepted && !rejected && !isEditing && (
        <div className="flex gap-2 pt-3 border-t border-gray-200">
          {isPremiumPrompt ? (
            <button
              onClick={handleAccept}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-600 text-white py-3 px-4 rounded-lg hover:from-yellow-600 hover:to-orange-700 transition-colors duration-200 text-sm font-medium"
            >
              <Crown className="w-4 h-4" />
              Upgrade to Premium
            </button>
          ) : (
            <>
              <button
                onClick={handleAccept}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm font-medium"
              >
                <Check className="w-4 h-4" />
                Accept
              </button>

              <button
                onClick={() => onReject(suggestion.id)}
                className="flex items-center justify-center gap-2 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200 text-sm font-medium"
              >
                <X className="w-4 h-4" />
                Skip
              </button>
            </>
          )}
        </div>
      )}

      {/* Status Indicators */}
      {accepted && (
        <div className="flex items-center gap-2 pt-3 border-t border-green-200 text-green-700">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">Applied</span>
        </div>
      )}

      {rejected && (
        <div className="flex items-center gap-2 pt-3 border-t border-gray-200 text-gray-500">
          <X className="w-4 h-4" />
          <span className="text-sm font-medium">Skipped</span>
        </div>
      )}
    </div>
  )
}

export default SuggestionCard