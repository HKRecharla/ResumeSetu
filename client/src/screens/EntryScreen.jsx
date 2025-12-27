import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useFlow } from '../context/FlowContext'
import { useUser } from '../context/UserContext'
import { useTranslation } from '../hooks/useTranslation'
import { FLOW_TYPES } from '../constants'
import FlowCard from '../components/FlowCard'
import LanguageSelector from '../components/LanguageSelector'

function EntryScreen() {
  const navigate = useNavigate()
  const { setSelectedFlow } = useFlow()
  const { isAuthenticated } = useUser()
  const { t } = useTranslation()

  // Redirect authenticated users to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard')
    }
  }, [isAuthenticated, navigate])

  const flowOptions = [
    {
      type: FLOW_TYPES.NO_RESUME,
      title: t('no_resume_title'),
      subtitle: t('no_resume_subtitle')
    },
    {
      type: FLOW_TYPES.FIX_RESUME,
      title: t('fix_resume_title'),
      subtitle: t('fix_resume_subtitle')
    },
    {
      type: FLOW_TYPES.IMPROVE_RESUME,
      title: t('improve_resume_title'),
      subtitle: t('improve_resume_subtitle')
    },
    {
      type: FLOW_TYPES.CONVERT_RESUME,
      title: t('convert_resume_title'),
      subtitle: t('convert_resume_subtitle')
    }
  ]

  const handleFlowSelect = (flowType) => {
    setSelectedFlow(flowType)

    // Navigate directly to the appropriate flow (skip language selection)
    switch (flowType) {
      case FLOW_TYPES.NO_RESUME:
        navigate('/build/fresher')
        break
      case FLOW_TYPES.FIX_RESUME:
        navigate('/upload')
        break
      case FLOW_TYPES.IMPROVE_RESUME:
        navigate('/improve')
        break
      case FLOW_TYPES.CONVERT_RESUME:
        navigate('/convert')
        break
      default:
        navigate('/build/fresher')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Top Language Selector */}
      <div className="absolute top-4 right-4 z-10">
        <LanguageSelector />
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <span className="text-white font-bold text-3xl">RS</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            ResumeSetu
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t('app_tagline') || 'Fix. Improve. Download.'}
          </p>
        </div>

        {/* Flow Cards Grid */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {flowOptions.map((option) => (
              <FlowCard
                key={option.type}
                flowType={option.type}
                title={option.title}
                subtitle={option.subtitle}
                onSelect={handleFlowSelect}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicator */}
        <div className="text-center">
          <p className="text-gray-500 text-lg font-medium">
            {t('trusted_by')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default EntryScreen
