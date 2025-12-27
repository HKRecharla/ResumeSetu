import { View, Text, StyleSheet } from '@react-pdf/renderer'

const createStyles = (template) => StyleSheet.create({
  educationItem: {
    marginBottom: template === 'minimal' ? 8 : 6
  },
  degree: {
    fontSize: template === 'minimal' ? 12 : template === 'professional' ? 11 : 10,
    fontFamily: template === 'professional' ? 'Times-Bold' : 'Helvetica-Bold',
    color: '#111827',
    marginBottom: 2
  },
  institution: {
    fontSize: template === 'minimal' ? 11 : 10,
    color: '#374151',
    fontFamily: template === 'professional' ? 'Times-Roman' : 'Helvetica',
    marginBottom: 1
  },
  details: {
    fontSize: template === 'minimal' ? 10 : 9,
    color: '#6B7280',
    fontFamily: template === 'professional' ? 'Times-Roman' : 'Helvetica',
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
})

function PDFEducation({ educationData, template = 'simple' }) {
  const styles = createStyles(template)

  if (!educationData) {
    return null
  }

  return (
    <View style={styles.educationItem}>
      <Text style={styles.degree}>
        {educationData.degree}
      </Text>

      <Text style={styles.institution}>
        {educationData.institution}
      </Text>

      <View style={styles.details}>
        <Text>{educationData.year}</Text>
        {educationData.score && (
          <Text>{educationData.score}</Text>
        )}
      </View>
    </View>
  )
}

export default PDFEducation