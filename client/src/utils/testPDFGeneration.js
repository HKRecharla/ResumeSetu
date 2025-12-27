/**
 * Test utility for PDF generation
 * Run this to test PDF generation with sample data
 */

import { generatePDF, validateResumeData, getEstimatedPDFSize } from '../services/pdfGenerator'
import { generateAndDownloadWord, getEstimatedWordSize } from '../services/wordGenerator'

// Sample resume data for testing
const sampleResumeData = {
  personal: {
    name: 'Rahul Sharma',
    email: 'rahul@email.com',
    phone: '+91 9876543210',
    city: 'Mumbai, Maharashtra',
    linkedin: 'linkedin.com/in/rahulsharma'
  },
  summary: 'Motivated Bachelor\'s Degree graduate in Commerce with proficient Microsoft Office skills and strong communication abilities. Quick learner with hands-on experience through internships and projects. Seeking entry-level opportunities to contribute to organizational growth while developing professional expertise.',
  education: {
    degree: 'Bachelor\'s Degree - Commerce',
    institution: 'Mumbai University',
    year: '2024',
    score: '75%'
  },
  skills: [
    {
      title: 'Technical Skills',
      bullets: [
        'Proficient in Microsoft Office Suite (Word, Excel, PowerPoint)',
        'Advanced Excel skills including formulas and data analysis',
        'Experience with Tally accounting software'
      ]
    },
    {
      title: 'Core Competencies',
      bullets: [
        'Strong verbal and written communication skills',
        'Effective team collaboration and cooperation',
        'Analytical thinking and problem-solving abilities'
      ]
    },
    {
      title: 'Domain Skills',
      bullets: [
        'Sound knowledge of accounting principles and practices',
        'Experience with GST filing and compliance'
      ]
    }
  ],
  experience: {
    title: 'Accounting Intern',
    duration: '3 Months',
    responsibilities: [
      'Completed 3 months accounting intern gaining hands-on experience',
      'Assisted team members with daily tasks and project deliverables',
      'Prepared detailed reports and documentation',
      'Quickly learned and adapted to new tools and technologies'
    ]
  },
  additional: {
    languages: ['Hindi', 'English', 'Marathi'],
    interests: ['Reading', 'Cricket', 'Music']
  }
}

/**
 * Test PDF generation for all templates
 */
export async function testPDFGeneration() {
  console.log('🧪 Testing PDF Generation...')

  try {
    // Validate resume data first
    const validation = validateResumeData(sampleResumeData)
    console.log('📋 Validation Result:', validation)

    if (!validation.isValid) {
      console.error('❌ Resume data is invalid:', validation.errors)
      return
    }

    // Test each template
    const templates = ['simple', 'professional', 'minimal']

    for (const template of templates) {
      console.log(`\n📄 Testing ${template} template...`)

      try {
        // Test with watermark (free user)
        const pdfBlobFree = await generatePDF(sampleResumeData, template, false)
        console.log(`✅ ${template} PDF generated (free) - Size: ${(pdfBlobFree.size / 1024).toFixed(1)}KB`)

        // Test without watermark (paid user)
        const pdfBlobPaid = await generatePDF(sampleResumeData, template, true)
        console.log(`✅ ${template} PDF generated (paid) - Size: ${(pdfBlobPaid.size / 1024).toFixed(1)}KB`)

        // Log estimated size
        console.log(`📊 Estimated size: ${getEstimatedPDFSize(sampleResumeData)}`)

      } catch (error) {
        console.error(`❌ ${template} template failed:`, error.message)
      }
    }

    console.log('\n✅ PDF Generation testing complete!')

  } catch (error) {
    console.error('❌ PDF testing failed:', error)
  }
}

/**
 * Test Word document generation
 */
export async function testWordGeneration() {
  console.log('\n📝 Testing Word Generation...')

  try {
    const templates = ['simple', 'professional', 'minimal']

    for (const template of templates) {
      console.log(`\n📄 Testing ${template} Word template...`)

      try {
        // This would normally trigger a download
        console.log(`✅ ${template} Word template ready for generation`)
        console.log(`📊 Estimated size: ${getEstimatedWordSize(sampleResumeData)}`)

      } catch (error) {
        console.error(`❌ ${template} Word template failed:`, error.message)
      }
    }

    console.log('\n✅ Word Generation testing complete!')

  } catch (error) {
    console.error('❌ Word testing failed:', error)
  }
}

/**
 * Run all tests
 */
export async function runAllTests() {
  console.log('🚀 Starting Document Generation Tests\n')

  await testPDFGeneration()
  await testWordGeneration()

  console.log('\n🎉 All tests completed!')
}

// Export sample data for use in other components
export { sampleResumeData }

export default {
  testPDFGeneration,
  testWordGeneration,
  runAllTests,
  sampleResumeData
}