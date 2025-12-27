import { useState } from 'react'
import { useResume } from '../context/ResumeContext'
import { useTranslation } from '../hooks/useTranslation'
import { ChevronDown, Edit } from 'lucide-react'
import SectionEditor from './SectionEditor'

const SECTION_TYPES = {
  PERSONAL: 'personal',
  EDUCATION: 'education',
  SKILLS: 'skills',
  EXPERIENCE: 'experience',
  ADDITIONAL: 'additional'
}

function QuickEditPanel({ className = '' }) {
  const { resumeData, finalResumeData } = useResume()
  const { t } = useTranslation()
  const [expandedSection, setExpandedSection] = useState(null)
  const [editingSection, setEditingSection] = useState(null)

  const sections = [
    {
      id: SECTION_TYPES.PERSONAL,
      title: t('personal_info'),
      icon: '👤',
      data: resumeData.personal,
      preview: finalResumeData?.personal ?
        `${finalResumeData.personal.name} • ${finalResumeData.personal.email}` :
        'Not completed'
    },
    {
      id: SECTION_TYPES.EDUCATION,
      title: t('education'),
      icon: '🎓',
      data: resumeData.education,
      preview: finalResumeData?.education ?
        `${finalResumeData.education.degree} • ${finalResumeData.education.year}` :
        'Not completed'
    },
    {
      id: SECTION_TYPES.SKILLS,
      title: t('skills'),
      icon: '⚡',
      data: resumeData.skills,
      preview: finalResumeData?.skills ?
        `${Object.values(resumeData.skills).flat().length} skills selected` :
        'Not completed'
    },
    {
      id: SECTION_TYPES.EXPERIENCE,
      title: t('experience'),
      icon: '💼',
      data: resumeData.experience,
      preview: resumeData.experience?.hasExperience ?
        finalResumeData?.experience?.title || 'Experience added' :
        'No experience'
    },
    {
      id: SECTION_TYPES.ADDITIONAL,
      title: t('additional'),
      icon: '📋',
      data: resumeData.additional,
      preview: finalResumeData?.additional ?
        `${(finalResumeData.additional.languages || []).length + (finalResumeData.additional.interests || []).length} items` :
        'Not completed'
    }
  ]

  const toggleSection = (sectionId) => {
    if (expandedSection === sectionId) {
      setExpandedSection(null)
      setEditingSection(null)
    } else {
      setExpandedSection(sectionId)
    }
  }

  const startEdit = (sectionId, e) => {
    e.stopPropagation()
    setEditingSection(sectionId)
    setExpandedSection(sectionId)
  }

  const stopEdit = () => {
    setEditingSection(null)
  }

  return (
    <div className={className}>
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Quick Edit</h2>
          <p className="text-sm text-gray-600 mt-1">
            Click any section to expand and edit
          </p>
        </div>

        <div className="divide-y divide-gray-100">
          {sections.map((section) => {
            const isExpanded = expandedSection === section.id
            const isEditing = editingSection === section.id
            const isCompleted = section.preview !== 'Not completed'

            return (
              <div key={section.id} className="transition-all duration-200">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full p-4 text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{section.icon}</span>
                      <div>
                        <h3 className="font-medium text-gray-900">{section.title}</h3>
                        <p className={`text-sm ${isCompleted ? 'text-green-600' : 'text-gray-500'}`}>
                          {section.preview}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div
                        onClick={(e) => startEdit(section.id, e)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors duration-200 cursor-pointer"
                        title={`Edit ${section.title}`}
                      >
                        <Edit className="w-4 h-4" />
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </div>
                </button>

                {/* Section Content */}
                {isExpanded && (
                  <div className="border-t bg-gray-50">
                    {isEditing ? (
                      <div className="p-4">
                        <SectionEditor
                          sectionType={section.id}
                          sectionData={section.data}
                          onSave={stopEdit}
                          onCancel={stopEdit}
                        />
                      </div>
                    ) : (
                      <div className="p-4">
                        <div className="text-sm text-gray-600 mb-3">
                          {getSectionSummary(section.id, section.data, finalResumeData)}
                        </div>

                        <button
                          onClick={() => setEditingSection(section.id)}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          Edit this section →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Helper function to get detailed section summary
function getSectionSummary(sectionId, data, finalData) {
  switch (sectionId) {
    case SECTION_TYPES.PERSONAL:
      return finalData?.personal ?
        `Name: ${finalData.personal.name}, Email: ${finalData.personal.email}, Phone: ${finalData.personal.phone}` :
        'Complete your personal information'

    case SECTION_TYPES.EDUCATION:
      return finalData?.education ?
        `${finalData.education.degree} from ${finalData.education.institution}` :
        'Add your educational background'

    case SECTION_TYPES.SKILLS:
      const skillCount = Object.values(data || {}).flat().length
      return skillCount > 0 ?
        `${skillCount} skills across ${Object.keys(data || {}).length} categories` :
        'Select your skills and competencies'

    case SECTION_TYPES.EXPERIENCE:
      return data?.hasExperience ?
        `${finalData?.experience?.title || 'Experience'} - ${finalData?.experience?.duration || 'Duration not set'}` :
        'Add internship or project experience'

    case SECTION_TYPES.ADDITIONAL:
      const langCount = (data?.languages || []).length
      const hobbyCount = (data?.hobbies || []).length
      return langCount + hobbyCount > 0 ?
        `${langCount} languages, ${hobbyCount} interests` :
        'Add languages and interests'

    default:
      return 'Click to edit'
  }
}

export default QuickEditPanel