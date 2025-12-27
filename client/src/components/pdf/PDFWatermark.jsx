import { View, Text, StyleSheet } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  watermarkContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 0,
    pointerEvents: 'none'
  },
  watermarkText: {
    fontSize: 48,
    color: '#E5E7EB',
    opacity: 0.15,
    transform: 'rotate(-45deg)',
    textAlign: 'center',
    fontWeight: 'bold'
  }
})

function PDFWatermark() {
  return (
    <View style={styles.watermarkContainer} fixed>
      <Text style={styles.watermarkText}>
        Created with ResumeSetu - Get Premium
      </Text>
    </View>
  )
}

export default PDFWatermark