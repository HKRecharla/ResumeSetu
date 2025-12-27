import { useResume } from '../context/ResumeContext'
import { getTemplateStyles } from '../data/templateStyles'

function ResumePreview({ className = '' }) {
  const { finalResumeData, selectedTemplate, isGenerating } = useResume()

  if (isGenerating) {
    return (
      <div className={`bg-white rounded-lg shadow-sm border ${className}`}>
        <div className="flex items-center justify-center h-[29.7cm] text-gray-500">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Generating your resume...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!finalResumeData) {
    return (
      <div className={`bg-white rounded-lg shadow-sm border ${className}`}>
        <div className="flex items-center justify-center h-[29.7cm] text-gray-500">
          <div className="text-center">
            <p>Complete all sections to see your resume preview</p>
          </div>
        </div>
      </div>
    )
  }

  const styles = getTemplateStyles(selectedTemplate)

  return (
    <div className={`bg-gray-100 p-4 rounded-lg ${className}`}>
      <div className={styles.styles.container}>
        {/* Header Section */}
        <header className="mb-8">
          <h1 className={styles.styles.header.name}>
            {finalResumeData.personal.name || 'Your Name'}
          </h1>

          <div className={styles.styles.header.contact}>
            {finalResumeData.personal.email && (
              <div>{finalResumeData.personal.email}</div>
            )}
            {finalResumeData.personal.phone && (
              <div>{finalResumeData.personal.phone}</div>
            )}
            {finalResumeData.personal.city && (
              <div>{finalResumeData.personal.city}</div>
            )}
            {finalResumeData.personal.linkedin && (
              <div>{finalResumeData.personal.linkedin}</div>
            )}
          </div>

          <div className={styles.styles.header.divider}></div>
        </header>

        {/* Professional Summary */}
        {finalResumeData.summary && (
          <section className={styles.styles.section.spacing}>
            <h2 className={styles.styles.section.title}>Professional Summary</h2>
            <div className={styles.styles.summary}>
              {finalResumeData.summary}
            </div>
          </section>
        )}

        {/* Education */}
        {finalResumeData.education && (
          <section className={styles.styles.section.spacing}>
            <h2 className={styles.styles.section.title}>Education</h2>
            <div className={styles.styles.section.content}>
              <div className={styles.styles.education.degree}>
                {finalResumeData.education.degree}
              </div>
              <div className={styles.styles.education.institution}>
                {finalResumeData.education.institution}
              </div>
              <div className={styles.styles.education.details}>
                <span>{finalResumeData.education.year}</span>
                {finalResumeData.education.score && (
                  <span>{finalResumeData.education.score}</span>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Skills */}
        {finalResumeData.skills && finalResumeData.skills.length > 0 && (
          <section className={styles.styles.section.spacing}>
            <h2 className={styles.styles.section.title}>Skills</h2>
            <div className={styles.styles.section.content}>
              {finalResumeData.skills.map((skillSection, index) => (
                <div key={index} className="mb-3">
                  <div className="font-semibold text-gray-900 mb-1">
                    {skillSection.title}
                  </div>
                  <div className={styles.styles.skills}>
                    {skillSection.bullets?.join(' • ') || ''}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {finalResumeData.experience && (
          <section className={styles.styles.section.spacing}>
            <h2 className={styles.styles.section.title}>Experience</h2>
            <div className={styles.styles.section.content}>
              <div className={styles.styles.experience.title}>
                {finalResumeData.experience.title}
              </div>
              <div className={styles.styles.experience.duration}>
                {finalResumeData.experience.duration}
              </div>
              <ul className={styles.styles.experience.bullets}>
                {finalResumeData.experience.responsibilities?.map((resp, index) => (
                  <li key={index}>{resp}</li>
                )) || null}
              </ul>
            </div>
          </section>
        )}

        {/* Languages */}
        {finalResumeData.additional?.languages && finalResumeData.additional.languages.length > 0 && (
          <section className={styles.styles.section.spacing}>
            <h2 className={styles.styles.section.title}>Languages</h2>
            <div className={styles.styles.additional}>
              {finalResumeData.additional.languages.join(', ')}
            </div>
          </section>
        )}

        {/* Interests */}
        {finalResumeData.additional?.interests && finalResumeData.additional.interests.length > 0 && (
          <section className={styles.styles.section.spacing}>
            <h2 className={styles.styles.section.title}>Interests</h2>
            <div className={styles.styles.additional}>
              {finalResumeData.additional.interests.join(', ')}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default ResumePreview