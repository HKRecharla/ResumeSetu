import { Document, Page, View, StyleSheet, Font } from '@react-pdf/renderer'
import PDFHeader from './PDFHeader'
import PDFSection from './PDFSection'
import PDFEducation from './PDFEducation'
import PDFSkills from './PDFSkills'
import PDFExperience from './PDFExperience'
import PDFWatermark from './PDFWatermark'

// Register fonts for better compatibility
Font.register({
  family: 'Helvetica',
  src: 'https://fonts.gstatic.com/s/helvetica/v1/helvetica-regular.ttf'
})

const createStyles = (template) => StyleSheet.create({
  page: {
    size: 'A4',
    paddingTop: template === 'minimal' ? 50 : 40,
    paddingBottom: 40,
    paddingHorizontal: template === 'minimal' ? 50 : 40,
    backgroundColor: '#FFFFFF',
    fontFamily: template === 'professional' ? 'Times-Roman' : 'Helvetica',
    color: '#111827'
  },
  content: {
    position: 'relative',
    zIndex: 1
  },
  summaryText: {
    fontSize: template === 'minimal' ? 11 : template === 'professional' ? 10.5 : 10,
    lineHeight: template === 'minimal' ? 1.8 : template === 'professional' ? 1.6 : 1.5,
    textAlign: 'justify',
    color: '#374151'
  },
  additionalList: {
    fontSize: template === 'minimal' ? 10 : 9,
    color: '#374151',
    lineHeight: 1.4
  }
})

function PDFDocument({ resumeData, template = 'simple', showWatermark = false }) {
  const styles = createStyles(template)

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Watermark for free users */}
        {showWatermark && <PDFWatermark />}

        <View style={styles.content}>
          {/* Header with personal info */}
          <PDFHeader
            personalData={resumeData.personal}
            template={template}
          />

          {/* Professional Summary */}
          {resumeData.summary && (
            <PDFSection title="Professional Summary" template={template}>
              <View style={styles.summaryText}>
                {resumeData.summary}
              </View>
            </PDFSection>
          )}

          {/* Education */}
          {resumeData.education && (
            <PDFSection title="Education" template={template}>
              <PDFEducation
                educationData={resumeData.education}
                template={template}
              />
            </PDFSection>
          )}

          {/* Skills */}
          {resumeData.skills && resumeData.skills.length > 0 && (
            <PDFSection title="Skills" template={template}>
              <PDFSkills
                skillsData={resumeData.skills}
                template={template}
              />
            </PDFSection>
          )}

          {/* Experience */}
          {resumeData.experience && (
            <PDFSection title="Experience" template={template}>
              <PDFExperience
                experienceData={resumeData.experience}
                template={template}
              />
            </PDFSection>
          )}

          {/* Languages */}
          {resumeData.additional?.languages && resumeData.additional.languages.length > 0 && (
            <PDFSection title="Languages" template={template}>
              <View style={styles.additionalList}>
                {resumeData.additional.languages.join(', ')}
              </View>
            </PDFSection>
          )}

          {/* Interests */}
          {resumeData.additional?.interests && resumeData.additional.interests.length > 0 && (
            <PDFSection title="Interests" template={template}>
              <View style={styles.additionalList}>
                {resumeData.additional.interests.join(', ')}
              </View>
            </PDFSection>
          )}
        </View>
      </Page>
    </Document>
  )
}

export default PDFDocument