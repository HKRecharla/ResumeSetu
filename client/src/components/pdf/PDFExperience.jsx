import { View, Text, StyleSheet } from '@react-pdf/renderer'

const createStyles = (template) => StyleSheet.create({
  experienceItem: {
    marginBottom: template === 'minimal' ? 12 : 8
  },
  jobTitle: {
    fontSize: template === 'minimal' ? 12 : template === 'professional' ? 11 : 10,
    fontFamily: template === 'professional' ? 'Times-Bold' : 'Helvetica-Bold',
    color: '#111827',
    marginBottom: 2
  },
  duration: {
    fontSize: template === 'minimal' ? 10 : 9,
    color: '#6B7280',
    fontFamily: template === 'professional' ? 'Times-Roman' : 'Helvetica',
    marginBottom: template === 'minimal' ? 6 : 4
  },
  responsibilities: {
    paddingLeft: template === 'minimal' ? 0 : 8
  },
  bulletPoint: {
    fontSize: template === 'minimal' ? 10 : 9,
    color: '#374151',
    fontFamily: template === 'professional' ? 'Times-Roman' : 'Helvetica',
    marginBottom: template === 'minimal' ? 4 : 2,
    lineHeight: template === 'minimal' ? 1.6 : 1.4
  }
})

function PDFExperience({ experienceData, template = 'simple' }) {
  const styles = createStyles(template)

  if (!experienceData) {
    return null
  }

  return (
    <View style={styles.experienceItem}>
      <Text style={styles.jobTitle}>
        {experienceData.title}
      </Text>

      <Text style={styles.duration}>
        {experienceData.duration}
      </Text>

      <View style={styles.responsibilities}>
        {experienceData.responsibilities?.map((responsibility, index) => (
          <Text key={index} style={styles.bulletPoint}>
            {template === 'minimal' ? '—' : '•'} {responsibility}
          </Text>
        )) || null}
      </View>
    </View>
  )
}

export default PDFExperience