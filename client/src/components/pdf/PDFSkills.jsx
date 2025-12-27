import { View, Text, StyleSheet } from '@react-pdf/renderer'

const createStyles = (template) => StyleSheet.create({
  skillSection: {
    marginBottom: template === 'minimal' ? 8 : 6
  },
  skillCategory: {
    fontSize: template === 'minimal' ? 11 : 10,
    fontFamily: template === 'professional' ? 'Times-Bold' : 'Helvetica-Bold',
    color: '#111827',
    marginBottom: 2
  },
  skillList: {
    fontSize: template === 'minimal' ? 10 : 9,
    color: '#374151',
    fontFamily: template === 'professional' ? 'Times-Roman' : 'Helvetica',
    lineHeight: template === 'minimal' ? 1.6 : 1.4
  }
})

function PDFSkills({ skillsData, template = 'simple' }) {
  const styles = createStyles(template)

  if (!skillsData || skillsData.length === 0) {
    return null
  }

  return (
    <View>
      {skillsData.map((skillSection, index) => (
        <View key={index} style={styles.skillSection}>
          <Text style={styles.skillCategory}>
            {skillSection.title}:
          </Text>
          <Text style={styles.skillList}>
            {skillSection.bullets?.join(', ') || ''}
          </Text>
        </View>
      ))}
    </View>
  )
}

export default PDFSkills