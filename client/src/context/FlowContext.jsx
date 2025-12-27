import { createContext, useContext, useState, useEffect } from 'react'
import { FLOW_TYPES, LANGUAGES, STORAGE_KEYS } from '../constants'
import { getFromStorage, saveToStorage } from '../utils/localStorage'

const FlowContext = createContext(null)

export function FlowProvider({ children }) {
  const [selectedFlow, setSelectedFlow] = useState(() => 
    getFromStorage(STORAGE_KEYS.FLOW) || null
  )
  const [language, setLanguage] = useState(() => {
    const savedLanguage = getFromStorage(STORAGE_KEYS.LANGUAGE)
    // Validate that the saved language is supported (English or Hindi only)
    if (savedLanguage && Object.values(LANGUAGES).includes(savedLanguage)) {
      return savedLanguage
    }
    return LANGUAGES.ENGLISH
  })
  const [currentStep, setCurrentStep] = useState(() => 
    getFromStorage(STORAGE_KEYS.DRAFT_STEP) || 1
  )

  // Persist flow selection
  useEffect(() => {
    if (selectedFlow) {
      saveToStorage(STORAGE_KEYS.FLOW, selectedFlow)
    }
  }, [selectedFlow])

  // Persist language
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LANGUAGE, language)
  }, [language])

  // Persist step
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.DRAFT_STEP, currentStep)
  }, [currentStep])

  const resetFlow = () => {
    setSelectedFlow(null)
    setCurrentStep(1)
    localStorage.removeItem(STORAGE_KEYS.FLOW)
    localStorage.removeItem(STORAGE_KEYS.DRAFT_STEP)
  }

  const value = {
    selectedFlow,
    setSelectedFlow,
    language,
    setLanguage,
    currentStep,
    setCurrentStep,
    resetFlow,
    isFlowSelected: !!selectedFlow
  }

  return (
    <FlowContext.Provider value={value}>
      {children}
    </FlowContext.Provider>
  )
}

export function useFlow() {
  const context = useContext(FlowContext)
  if (!context) {
    throw new Error('useFlow must be used within FlowProvider')
  }
  return context
}

export default FlowContext
