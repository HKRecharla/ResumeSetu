import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useFlow } from '../context/FlowContext'
import { useResume } from '../context/ResumeContext'
import { useTranslation } from '../hooks/useTranslation'
import { TOTAL_STEPS, BUILDER_STEPS } from '../constants'
import { ArrowLeft, ArrowRight } from 'lucide-react'

// Step Components
import PersonalInfoStep from '../components/steps/PersonalInfoStep'
import EducationStep from '../components/steps/EducationStep'
import SkillsStep from '../components/steps/SkillsStep'
import ExperienceStep from '../components/steps/ExperienceStep'
import AdditionalStep from '../components/steps/AdditionalStep'
import StepProgress from '../components/StepProgress'

function FresherBuilderScreen() {
  const navigate = useNavigate()
  const { step } = useParams()
  const { currentStep, setCurrentStep } = useFlow()
  const { resumeData, isResumeComplete } = useResume()
  const { t } = useTranslation()

  // Sync URL step with state
  useEffect(() => {
    if (step) {
      const stepNum = parseInt(step)
      if (stepNum >= 1 && stepNum <= TOTAL_STEPS) {
        setCurrentStep(stepNum)
      }
    }
  }, [step, setCurrentStep])

  const stepTitles = {
    [BUILDER_STEPS.PERSONAL]: t('personal_info'),
    [BUILDER_STEPS.EDUCATION]: t('education'),
    [BUILDER_STEPS.SKILLS]: t('skills'),
    [BUILDER_STEPS.EXPERIENCE]: t('experience'),
    [BUILDER_STEPS.ADDITIONAL]: t('additional')
  }

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      const nextStep = currentStep + 1
      setCurrentStep(nextStep)
      navigate(`/build/fresher/${nextStep}`)
    } else {
      // Go to preview
      navigate('/preview')
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      const prevStep = currentStep - 1
      setCurrentStep(prevStep)
      navigate(`/build/fresher/${prevStep}`)
    } else {
      navigate('/language')
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case BUILDER_STEPS.PERSONAL:
        return <PersonalInfoStep />
      case BUILDER_STEPS.EDUCATION:
        return <EducationStep />
      case BUILDER_STEPS.SKILLS:
        return <SkillsStep />
      case BUILDER_STEPS.EXPERIENCE:
        return <ExperienceStep />
      case BUILDER_STEPS.ADDITIONAL:
        return <AdditionalStep />
      default:
        return <PersonalInfoStep />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <StepProgress 
          currentStep={currentStep} 
          totalSteps={TOTAL_STEPS}
          stepTitles={stepTitles}
        />

        {/* Step Title */}
        <div className="text-center mb-6">
          <h1 className="text-xl font-semibold text-gray-900">
            {stepTitles[currentStep]}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {t('step')} {currentStep} {t('of')} {TOTAL_STEPS}
          </p>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6 animate-fadeIn">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4">
          <button
            onClick={handleBack}
            className="btn-secondary flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('back')}
          </button>

          <button
            onClick={handleNext}
            className="btn-primary flex items-center gap-2"
          >
            {currentStep === TOTAL_STEPS ? t('preview') : t('next')}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default FresherBuilderScreen
