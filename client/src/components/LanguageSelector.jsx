import { useState, useRef, useEffect } from 'react'
import { useFlow } from '../context/FlowContext'
import { LANGUAGES } from '../constants'
import { ChevronDown, Globe } from 'lucide-react'

function LanguageSelector({ className = '' }) {
  const [isOpen, setIsOpen] = useState(false)
  const { language, setLanguage } = useFlow()
  const dropdownRef = useRef(null)

  const languageOptions = [
    { id: LANGUAGES.ENGLISH, label: 'English', native: 'English', flag: '🇺🇸' },
    { id: LANGUAGES.HINDI, label: 'Hindi', native: 'हिंदी', flag: '🇮🇳' }
  ]

  const selectedLanguage = languageOptions.find(lang => lang.id === language) || languageOptions[0]

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLanguageSelect = (langId) => {
    setLanguage(langId)
    setIsOpen(false)
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        title={`Language: ${selectedLanguage.native}`}
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{selectedLanguage.native}</span>
        <span className="sm:hidden">{selectedLanguage.flag}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="py-1">
            {languageOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleLanguageSelect(option.id)}
                className={`
                  w-full px-4 py-3 text-left text-sm hover:bg-gray-100 transition-colors duration-200
                  flex items-center gap-3
                  ${language === option.id ? 'bg-blue-50 text-blue-600' : 'text-gray-900'}
                `}
              >
                <span className="text-lg">{option.flag}</span>
                <div>
                  <div className="font-medium">{option.native}</div>
                  {option.native !== option.label && (
                    <div className="text-xs text-gray-500">{option.label}</div>
                  )}
                </div>
                {language === option.id && (
                  <div className="ml-auto">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default LanguageSelector