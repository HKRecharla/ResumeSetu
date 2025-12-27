import { View, Text, StyleSheet } from '@react-pdf/renderer'

const createStyles = (template) => StyleSheet.create({
  header: {
    marginBottom: template === 'minimal' ? 24 : template === 'professional' ? 20 : 16,
    textAlign: 'center',
    borderBottom: template === 'professional' ? '2 solid #2563EB' : template === 'simple' ? '1 solid #D1D5DB' : 'none',
    paddingBottom: template === 'minimal' ? 16 : 12
  },
  name: {
    fontSize: template === 'minimal' ? 24 : template === 'professional' ? 20 : 18,
    fontFamily: template === 'professional' ? 'Times-Bold' : 'Helvetica-Bold',
    color: '#111827',
    marginBottom: template === 'minimal' ? 8 : 4
  },
  contactInfo: {
    fontSize: template === 'minimal' ? 12 : 10,
    color: '#6B7280',
    fontFamily: template === 'professional' ? 'Times-Roman' : 'Helvetica',
    lineHeight: 1.4
  }
})

function PDFHeader({ personalData, template = 'simple' }) {
  const styles = createStyles(template)

  const contactItems = [
    personalData.email,
    personalData.phone,
    personalData.city,
    personalData.linkedin
  ].filter(Boolean)

  return (
    <View style={styles.header}>
      <Text style={styles.name}>
        {personalData.name || 'Your Name'}
      </Text>

      {contactItems.length > 0 && (
        <Text style={styles.contactInfo}>
          {contactItems.join(' • ')}
        </Text>
      )}
    </View>
  )
}

export default PDFHeader