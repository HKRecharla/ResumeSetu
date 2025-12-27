import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeftIcon,
  DownloadIcon,
  FilterIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  CrownIcon,
  LockIcon
} from 'lucide-react'
import SuggestionCard from '../components/SuggestionCard'
import usePremiumStatus from '../hooks/usePremiumStatus'
import { useUser } from '../context/UserContext'

// Sample suggestions data
const SAMPLE_SUGGESTIONS = [
  {
    id: 1,
    type: 'weak_action',
    section: 'experience',
    original: 'I was responsible for helping team members with their tasks',
    improved: 'Guided and mentored team members to complete project deliverables',
    description: 'Replace weak action verb with stronger alternative',
    severity: 'high',
    context: '...experience section: I was responsible for helping team members...'
  },
  {
    id: 2,
    type: 'passive_voice',
    section: 'experience',
    original: 'Projects were completed on time by me',
    improved: 'Delivered all assigned projects on schedule',
    description: 'Convert from passive to active voice',
    severity: 'high'
  },
  {
    id: 3,
    type: 'missing_metrics',
    section: 'experience',
    original: 'Increased sales performance significantly',
    improved: 'Increased sales performance by 25% over 6 months',
    description: 'Add specific numbers or metrics to quantify impact',
    severity: 'high'
  },
  {
    id: 4,
    type: 'personal_pronoun',
    section: 'summary',
    original: 'I am a dedicated professional with strong communication skills',
    improved: 'Dedicated professional with strong communication skills',
    description: 'Remove personal pronouns - start with action verbs',
    severity: 'medium'
  },
  {
    id: 5,
    type: 'vague_quantifier',
    section: 'experience',
    original: 'Worked with various clients on different projects',
    improved: 'Collaborated with 15+ enterprise clients across multiple project portfolios',
    description: 'Be specific with numbers and details',
    severity: 'medium'
  },
  {
    id: 6,
    type: 'redundant_words',
    section: 'skills',
    original: 'Very proficient in Microsoft Office applications',
    improved: 'Proficient in Microsoft Office applications',
    description: 'Remove unnecessary qualifier words',
    severity: 'low'
  }
]

const getSeverityFilters = (suggestions) => [
  { key: 'all', label: 'All Issues', count: suggestions.length },
  { key: 'high', label: 'High Priority', count: suggestions.filter(s => s.severity === 'high').length },
  { key: 'medium', label: 'Medium Priority', count: suggestions.filter(s => s.severity === 'medium').length },
  { key: 'low', label: 'Low Priority', count: suggestions.filter(s => s.severity === 'low').length }
]

function FixSuggestionsScreen() {
  const navigate = useNavigate()
  const { isPremium, getLimitedSuggestions, checkAccess, PREMIUM_FEATURES } = usePremiumStatus()
  const { isAuthenticated } = useUser()
  const [suggestions, setSuggestions] = useState(SAMPLE_SUGGESTIONS)
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('all')
  const [acceptedSuggestions, setAcceptedSuggestions] = useState(new Set())
  const [rejectedSuggestions, setRejectedSuggestions] = useState(new Set())

  useEffect(() => {
    // Load suggestions from sessionStorage
    const suggestionsStr = sessionStorage.getItem('resumeSuggestions')

    let loadedSuggestions = SAMPLE_SUGGESTIONS
    if (suggestionsStr) {
      const rawSuggestions = JSON.parse(suggestionsStr)
      loadedSuggestions = rawSuggestions.length > 0 ? rawSuggestions : SAMPLE_SUGGESTIONS
    }

    // Apply premium limitations
    const limitedSuggestions = getLimitedSuggestions(loadedSuggestions)
    setSuggestions(limitedSuggestions)

    const timer = setTimeout(() => {
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [getLimitedSuggestions])

  const severityFilters = getSeverityFilters(suggestions)

  const filteredSuggestions = suggestions.filter(suggestion => {
    if (activeFilter === 'all') return true
    return suggestion.severity === activeFilter
  })

  const handleAcceptSuggestion = (id, improvedText) => {
    setAcceptedSuggestions(prev => new Set([...prev, id]))
    setRejectedSuggestions(prev => {
      const newSet = new Set(prev)
      newSet.delete(id)
      return newSet
    })

    // Update the suggestion with the accepted text
    setSuggestions(prev =>
      prev.map(s => s.id === id ? { ...s, improved: improvedText } : s)
    )
  }

  const handleRejectSuggestion = (id) => {
    setRejectedSuggestions(prev => new Set([...prev, id]))
    setAcceptedSuggestions(prev => {
      const newSet = new Set(prev)
      newSet.delete(id)
      return newSet
    })
  }

  const handleDownloadFixed = () => {
    // Check premium access for downloads
    if (!checkAccess(PREMIUM_FEATURES.UNLIMITED_DOWNLOADS)) {
      navigate('/auth', {
        state: {
          reason: 'download_limit',
          message: 'Please log in to continue downloading resumes',
          redirectAfter: '/fix/suggestions'
        }
      })
      return
    }

    // In a real app, generate the fixed resume here
    console.log('Downloading fixed resume with accepted changes:', Array.from(acceptedSuggestions))
    // You could navigate to a download screen or trigger a download
  }

  const handleUpgradeClick = () => {
    if (!isAuthenticated) {
      navigate('/auth', {
        state: {
          reason: 'upgrade_premium',
          message: 'Please log in to upgrade to premium',
          redirectAfter: '/payment'
        }
      })
    } else {
      navigate('/payment', {
        state: {
          reason: 'suggestions_limit',
          feature: 'complete resume analysis'
        }
      })
    }
  }

  const handleBack = () => {
    navigate('/fix/analysis')
  }

  const appliedCount = acceptedSuggestions.size
  const totalSuggestions = suggestions.length

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading suggestions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>

            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Fix Your Resume</h1>
              <p className="text-gray-600">
                Review and apply suggestions to improve your resume
              </p>
            </div>
          </div>

          <button
            onClick={handleDownloadFixed}
            disabled={appliedCount === 0}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors
              ${appliedCount > 0
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            <DownloadIcon className="w-4 h-4" />
            Download Fixed Resume
          </button>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-lg border p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm text-gray-600">{appliedCount} of {totalSuggestions} applied</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${totalSuggestions > 0 ? (appliedCount / totalSuggestions) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border p-4 sticky top-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FilterIcon className="w-4 h-4" />
                Filter by Priority
              </h3>

              <div className="space-y-2">
                {severityFilters.map(filter => (
                  <button
                    key={filter.key}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`
                      w-full text-left px-3 py-2 rounded-lg text-sm transition-colors
                      ${activeFilter === filter.key
                        ? 'bg-blue-100 text-blue-800 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span>{filter.label}</span>
                      <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                        {filter.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-6 pt-4 border-t">
                <h4 className="font-medium text-gray-900 mb-3">Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Applied:</span>
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircleIcon className="w-3 h-3" />
                      <span>{appliedCount}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Remaining:</span>
                    <div className="flex items-center gap-1 text-orange-600">
                      <AlertCircleIcon className="w-3 h-3" />
                      <span>{totalSuggestions - appliedCount - rejectedSuggestions.size}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Suggestions */}
          <div className="lg:col-span-3">
            {filteredSuggestions.length === 0 ? (
              <div className="bg-white rounded-lg border p-8 text-center">
                <CheckCircleIcon className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  All {activeFilter} priority issues resolved!
                </h3>
                <p className="text-gray-600">
                  {activeFilter === 'all'
                    ? 'You\'ve reviewed all suggestions.'
                    : `Try viewing other priority levels or download your fixed resume.`
                  }
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredSuggestions.map(suggestion => (
                  <SuggestionCard
                    key={suggestion.id}
                    suggestion={suggestion}
                    onAccept={handleAcceptSuggestion}
                    onReject={handleRejectSuggestion}
                    onEdit={suggestion.isPremiumPrompt ? handleUpgradeClick : undefined}
                    accepted={acceptedSuggestions.has(suggestion.id)}
                    rejected={rejectedSuggestions.has(suggestion.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Action Bar */}
        {appliedCount > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">
                  {appliedCount} improvement{appliedCount !== 1 ? 's' : ''} ready to apply
                </p>
              </div>
              <button
                onClick={handleDownloadFixed}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2"
              >
                <DownloadIcon className="w-4 h-4" />
                Download Improved Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default FixSuggestionsScreen