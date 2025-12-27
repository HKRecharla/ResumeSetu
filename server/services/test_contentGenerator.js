/**
 * Test file for Resume Content Generator
 * Run with: node test_contentGenerator.js
 */

import {
  generateProfessionalSummary,
  generateSkillBullets,
  generateExperienceBullets,
  generateEducationSection,
  generateCompleteResumeContent,
  validateResumeContent
} from './resumeContentGenerator.js'

// Sample user data for testing
const sampleUserData = {
  personal: {
    name: 'Rahul Sharma',
    email: 'rahul@email.com',
    phone: '9876543210',
    city: 'mumbai',
    linkedin: 'linkedin.com/in/rahulsharma'
  },
  education: {
    qualification: 'graduate',
    stream: 'bcom',
    institution: 'Mumbai University',
    year: '2024',
    score: '75'
  },
  skills: {
    technical: ['ms_office', 'excel_advanced', 'tally'],
    soft: ['communication', 'teamwork', 'problem_solving'],
    domain: ['accounting', 'gst_filing']
  },
  experience: {
    hasExperience: true,
    title: 'Accounting Intern',
    duration: '3_months',
    responsibilities: ['assisted_team', 'prepared_reports', 'learned_tools']
  },
  additional: {
    languages: ['Hindi', 'English', 'Marathi'],
    hobbies: ['Reading', 'Cricket', 'Music']
  }
}

console.log('🧪 Testing Resume Content Generator\n')

// Test 1: Professional Summary
console.log('1️⃣ Professional Summary:')
const summary = generateProfessionalSummary(sampleUserData)
console.log(summary)
console.log(`Word count: ${summary.split(' ').length}\n`)

// Test 2: Skills Bullets
console.log('2️⃣ Skills Section:')
const skills = generateSkillBullets(sampleUserData.skills)
console.log(skills)
console.log()

// Test 3: Experience Bullets
console.log('3️⃣ Experience Bullets:')
const experienceBullets = generateExperienceBullets(sampleUserData.experience)
experienceBullets.forEach((bullet, index) => {
  console.log(`• ${bullet}`)
})
console.log()

// Test 4: Education Section
console.log('4️⃣ Education Section:')
const education = generateEducationSection(sampleUserData.education)
console.log(`Degree: ${education.degree}`)
console.log(`Institution: ${education.institution}`)
console.log(`Year: ${education.year}`)
console.log(`Score: ${education.score}\n`)

// Test 5: Complete Resume Content
console.log('5️⃣ Complete Resume Content:')
const completeContent = generateCompleteResumeContent(sampleUserData)
console.log(JSON.stringify(completeContent, null, 2))

// Test 6: Content Validation
console.log('\n6️⃣ Content Validation:')
const validation = validateResumeContent(completeContent)
console.log(`Valid: ${validation.isValid}`)
if (validation.issues.length > 0) {
  console.log('Issues:', validation.issues)
}

// Test edge cases
console.log('\n🔧 Testing Edge Cases:')

// Test with minimal data
const minimalData = {
  education: { qualification: '12th', institution: 'Local School' },
  skills: { soft: ['communication'] }
}

console.log('\nMinimal data summary:')
console.log(generateProfessionalSummary(minimalData))

// Test with no experience
const noExpData = {
  ...sampleUserData,
  experience: { hasExperience: false }
}

console.log('\nNo experience summary:')
console.log(generateProfessionalSummary(noExpData))

console.log('\n✅ Content Generator Testing Complete!')