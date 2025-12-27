import { createContext, useContext, useState, useEffect } from 'react'
import { TEMPLATES, STORAGE_KEYS } from '../constants'
import { getFromStorage, saveToStorage } from '../utils/localStorage'
import { transformResumeData } from '../utils/resumeDataTransformer'

const ResumeContext = createContext(null)

// Default empty resume structure
const defaultResumeData = {
  personal: {
    name: '',
    email: '',
    phone: '',
    city: '',
    linkedin: ''
  },
  education: {
    qualification: '',
    stream: '',
    institution: '',
    year: '',
    score: ''
  },
  skills: {
    technical: [],
    soft: [],
    domain: []
  },
  experience: {
    hasExperience: false,
    items: []
  },
  additional: {
    languages: [],
    hobbies: []
  }
}

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(() => {
    const saved = getFromStorage(STORAGE_KEYS.RESUME_DATA)
    return saved || defaultResumeData
  })
  
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES.SIMPLE)
  const [finalResumeData, setFinalResumeData] = useState(() => {
    const saved = getFromStorage(STORAGE_KEYS.FINAL_RESUME_DATA)
    return saved || null
  })
  const [isGenerating, setIsGenerating] = useState(false)

  // Auto-save resume data
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.RESUME_DATA, resumeData)
  }, [resumeData])

  // Auto-save final resume data
  useEffect(() => {
    if (finalResumeData) {
      saveToStorage(STORAGE_KEYS.FINAL_RESUME_DATA, finalResumeData)
    }
  }, [finalResumeData])

  // Generate final resume data when form data changes
  useEffect(() => {
    if (isResumeComplete(resumeData)) {
      setIsGenerating(true)
      // Simulate processing time for better UX
      setTimeout(() => {
        const transformed = transformResumeData(resumeData)
        setFinalResumeData(transformed)
        setIsGenerating(false)
      }, 500)
    }
  }, [resumeData])

  // Update a specific section
  const updateSection = (section, data) => {
    setResumeData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }))
  }

  // Update nested data (like adding to skills array)
  const updateNestedSection = (section, key, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }))
  }

  // Add experience item
  const addExperience = (item) => {
    setResumeData(prev => ({
      ...prev,
      experience: {
        ...prev.experience,
        hasExperience: true,
        items: [...prev.experience.items, item]
      }
    }))
  }

  // Reset resume
  const resetResume = () => {
    setResumeData(defaultResumeData)
    setFinalResumeData(null)
    localStorage.removeItem(STORAGE_KEYS.RESUME_DATA)
    localStorage.removeItem(STORAGE_KEYS.FINAL_RESUME_DATA)
  }

  // Check if resume has required data
  const isResumeComplete = () => {
    const { personal, education, skills } = resumeData
    return (
      personal.name &&
      personal.email &&
      personal.phone &&
      education.qualification &&
      (skills.technical.length > 0 || skills.soft.length > 0)
    )
  }

  const value = {
    // Form data
    resumeData,
    setResumeData,
    updateSection,
    updateNestedSection,
    addExperience,
    resetResume,
    isResumeComplete: isResumeComplete(resumeData),

    // Final resume data for preview/export
    finalResumeData,
    setFinalResumeData,
    isGenerating,

    // Template selection
    selectedTemplate,
    setSelectedTemplate,

    // Utility function to manually regenerate
    regenerateContent: () => {
      if (isResumeComplete(resumeData)) {
        const transformed = transformResumeData(resumeData)
        setFinalResumeData(transformed)
      }
    }
  }

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const context = useContext(ResumeContext)
  if (!context) {
    throw new Error('useResume must be used within ResumeProvider')
  }
  return context
}

export default ResumeContext
