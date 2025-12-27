import { View, Text, StyleSheet } from '@react-pdf/renderer'

const createStyles = (template) => StyleSheet.create({
  section: {
    marginBottom: template === 'minimal' ? 20 : template === 'professional' ? 16 : 12
  },
  sectionTitle: {
    fontSize: template === 'minimal' ? 14 : 12,
    fontFamily: template === 'professional' ? 'Times-Bold' : 'Helvetica-Bold',
    color: template === 'professional' ? '#1E40AF' : '#111827',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: template === 'minimal' ? 12 : template === 'professional' ? 8 : 6,
    borderBottom: template === 'professional' ? '1 solid #E5E7EB' : 'none',
    paddingBottom: template === 'professional' ? 2 : 0
  },
  content: {
    fontSize: template === 'minimal' ? 11 : 10,
    color: '#374151',
    fontFamily: template === 'professional' ? 'Times-Roman' : 'Helvetica',
    lineHeight: template === 'minimal' ? 1.8 : template === 'professional' ? 1.6 : 1.5
  }
})

function PDFSection({ title, children, template = 'simple' }) {
  const styles = createStyles(template)

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.content}>
        {children}
      </View>
    </View>
  )
}

export default PDFSection