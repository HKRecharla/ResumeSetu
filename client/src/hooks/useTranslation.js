import { useFlow } from '../context/FlowContext'
import { translations } from '../data/translations'
import { LANGUAGES } from '../constants'

/**
 * Hook to get translated UI strings based on selected language
 * @returns {Object} Translation functions and current language
 */
export function useTranslation() {
  const { language } = useFlow()

  // Get current language translations, fallback to English
  const currentTranslations = translations[language] || translations[LANGUAGES.ENGLISH]
  
  /**
   * Get translated string by key
   * @param {string} key - Translation key
   * @param {Object} params - Optional parameters for interpolation
   * @returns {string} Translated string
   */
  const t = (key, params = {}) => {
    let text = currentTranslations[key] || translations[LANGUAGES.ENGLISH][key] || key
    
    // Handle parameter interpolation like {{name}}
    Object.keys(params).forEach(param => {
      text = text.replace(new RegExp(`{{${param}}}`, 'g'), params[param])
    })
    
    return text
  }
  
  /**
   * Check if current language is RTL (for future support)
   */
  const isRTL = false // No RTL languages currently supported
  
  /**
   * Get all translations for current language
   */
  const getAllTranslations = () => currentTranslations
  
  return {
    t,
    language,
    isRTL,
    getAllTranslations
  }
}

export default useTranslation
