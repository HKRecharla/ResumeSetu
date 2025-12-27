import { useNavigate } from 'react-router-dom'
import { useFlow } from '../context/FlowContext'
import { useTranslation } from '../hooks/useTranslation'
import { FLOW_TYPES, LANGUAGES } from '../constants'
import { ArrowLeft, Check } from 'lucide-react'

function LanguageScreen() {
  const navigate = useNavigate()
  const { selectedFlow, language, setLanguage } = useFlow()
  const { t } = useTranslation()

  const languageOptions = [
    { id: LANGUAGES.ENGLISH, label: 'English', native: 'English' },
    { id: LANGUAGES.HINDI, label: 'Hindi', native: 'हिंदी' }
  ]

  const handleLanguageSelect = (langId) => {
    setLanguage(langId)
  }

  const handleContinue = () => {
    // Navigate based on selected flow
    switch (selectedFlow) {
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
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-md mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('back')}</span>
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {t('language_title')}
          </h1>
          <p className="text-gray-600">
            {t('language_subtitle')}
          </p>
        </div>

        {/* Language Options */}
        <div className="space-y-4 mb-8">
          {languageOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => handleLanguageSelect(option.id)}
              className={`
                w-full p-6 rounded-xl border-2 transition-all duration-200
                hover:shadow-md hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-100
                ${language === option.id
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300'
                }
              `}
            >
              <div className="text-center">
                <div className="text-2xl font-semibold text-gray-900 mb-1">
                  {option.native}
                </div>
                {language === option.id && (
                  <div className="flex justify-center">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={!language}
          className={`
            w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200
            ${language
              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          {t('continue')}
        </button>
      </div>
    </div>
  )
}

export default LanguageScreen
