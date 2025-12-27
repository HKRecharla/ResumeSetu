/**
 * Resume Analysis Service
 * Detects grammar issues, weak bullets, missing sections and generates improvements
 */

// Grammar patterns to detect common issues
const GRAMMAR_PATTERNS = [
  // Passive voice
  {
    pattern: /\b(was|were|being|been)\s+\w*ed\b/gi,
    type: 'passive_voice',
    severity: 'medium',
    description: 'Passive voice - use active voice for stronger impact'
  },

  // Weak action words
  {
    pattern: /\b(helped|assisted|worked on|was responsible for|did|made|got|had)\b/gi,
    type: 'weak_action',
    severity: 'high',
    description: 'Weak action verb - use stronger action words'
  },

  // Missing periods/punctuation
  {
    pattern: /[a-zA-Z0-9]\s*$/gm,
    type: 'missing_punctuation',
    severity: 'low',
    description: 'Missing punctuation at end of bullet'
  },

  // Inconsistent tense
  {
    pattern: /\b(am|is|are|doing|working)\b/gi,
    type: 'present_tense',
    severity: 'medium',
    description: 'Present tense in past experience - use past tense'
  },

  // Redundant words
  {
    pattern: /\b(very|really|quite|just|actually|basically|literally)\b/gi,
    type: 'redundant_words',
    severity: 'low',
    description: 'Remove redundant qualifier words'
  },

  // Personal pronouns
  {
    pattern: /\b(I|me|my|myself|we|us|our)\b/gi,
    type: 'personal_pronoun',
    severity: 'high',
    description: 'Remove personal pronouns - start with action verbs'
  }
]

// Strong action verbs for replacements
const STRONG_ACTION_VERBS = {
  'helped': ['Facilitated', 'Supported', 'Enabled', 'Guided', 'Mentored'],
  'assisted': ['Collaborated', 'Supported', 'Facilitated', 'Contributed'],
  'worked on': ['Developed', 'Implemented', 'Executed', 'Delivered', 'Created'],
  'was responsible for': ['Managed', 'Led', 'Oversaw', 'Directed', 'Coordinated'],
  'did': ['Executed', 'Completed', 'Accomplished', 'Performed', 'Delivered'],
  'made': ['Created', 'Developed', 'Established', 'Built', 'Designed'],
  'got': ['Achieved', 'Obtained', 'Secured', 'Acquired', 'Earned'],
  'had': ['Maintained', 'Possessed', 'Managed', 'Oversaw']
}

// Required resume sections
const REQUIRED_SECTIONS = [
  {
    key: 'personal',
    name: 'Contact Information',
    required: true,
    description: 'Name, email, phone number, location'
  },
  {
    key: 'summary',
    name: 'Professional Summary',
    required: false,
    description: 'Brief overview of your background and goals'
  },
  {
    key: 'experience',
    name: 'Work Experience',
    required: true,
    description: 'Professional work history and accomplishments'
  },
  {
    key: 'education',
    name: 'Education',
    required: true,
    description: 'Academic qualifications and certifications'
  },
  {
    key: 'skills',
    name: 'Skills',
    required: true,
    description: 'Technical and soft skills relevant to your field'
  }
]

// Weak bullet patterns
const WEAK_BULLET_PATTERNS = [
  {
    pattern: /^(duties included|responsibilities included|tasks included)/i,
    replacement: 'Start with specific action verbs instead of listing duties',
    type: 'duty_list'
  },
  {
    pattern: /\b(various|many|several|some|different)\b/gi,
    replacement: 'Be specific with numbers and details',
    type: 'vague_quantifier'
  },
  {
    pattern: /^[a-z]/,
    replacement: 'Start with capital letter',
    type: 'capitalization'
  },
  {
    pattern: /^(I |Me |My )/i,
    replacement: 'Remove personal pronouns, start with action verb',
    type: 'first_person'
  }
]

/**
 * Detect grammar issues in text
 */
export function detectGrammarIssues(text) {
  const issues = []

  if (!text || typeof text !== 'string') {
    return issues
  }

  GRAMMAR_PATTERNS.forEach(pattern => {
    const matches = [...text.matchAll(pattern.pattern)]

    matches.forEach(match => {
      issues.push({
        type: pattern.type,
        severity: pattern.severity,
        description: pattern.description,
        original: match[0],
        position: match.index,
        context: getContext(text, match.index, match[0].length),
        suggestions: generateGrammarSuggestions(match[0], pattern.type)
      })
    })
  })

  return issues
}

/**
 * Detect weak bullet points
 */
export function detectWeakBullets(bullets) {
  if (!Array.isArray(bullets)) {
    return []
  }

  const issues = []

  bullets.forEach((bullet, index) => {
    if (!bullet || typeof bullet !== 'string') return

    WEAK_BULLET_PATTERNS.forEach(pattern => {
      if (pattern.pattern.test(bullet)) {
        issues.push({
          bulletIndex: index,
          original: bullet,
          type: pattern.type,
          description: pattern.replacement,
          severity: 'medium',
          suggestions: generateBulletSuggestions(bullet, pattern.type)
        })
      }
    })

    // Check for missing metrics
    if (!/\d+/.test(bullet) && bullet.length > 20) {
      issues.push({
        bulletIndex: index,
        original: bullet,
        type: 'missing_metrics',
        description: 'Add numbers or metrics to quantify impact',
        severity: 'high',
        suggestions: [
          'Consider adding percentages, timeframes, or quantities',
          'Example: "Increased sales by 25%" instead of "Increased sales"'
        ]
      })
    }

    // Check bullet length
    if (bullet.length < 15) {
      issues.push({
        bulletIndex: index,
        original: bullet,
        type: 'too_short',
        description: 'Bullet point too brief - add more detail',
        severity: 'medium',
        suggestions: ['Expand to include impact, method, or result']
      })
    }
  })

  return issues
}

/**
 * Detect missing sections in resume
 */
export function detectMissingSections(sections) {
  const missing = []
  const present = Object.keys(sections || {})

  REQUIRED_SECTIONS.forEach(requiredSection => {
    if (requiredSection.required && !present.includes(requiredSection.key)) {
      missing.push({
        section: requiredSection.key,
        name: requiredSection.name,
        description: requiredSection.description,
        severity: 'high',
        suggestions: [
          `Add ${requiredSection.name} section to complete your resume`,
          requiredSection.description
        ]
      })
    }
  })

  // Check for empty sections
  present.forEach(sectionKey => {
    const section = sections[sectionKey]
    if (!section || (typeof section === 'object' && Object.keys(section).length === 0)) {
      missing.push({
        section: sectionKey,
        name: REQUIRED_SECTIONS.find(s => s.key === sectionKey)?.name || sectionKey,
        description: 'Section exists but appears to be empty',
        severity: 'medium',
        suggestions: [`Add content to your ${sectionKey} section`]
      })
    }
  })

  return missing
}

/**
 * Generate improvement for specific text and issue type
 */
export function generateImprovement(original, issueType) {
  if (!original || typeof original !== 'string') {
    return { improved: original, explanation: 'No improvement needed' }
  }

  let improved = original
  let explanation = ''

  switch (issueType) {
    case 'weak_action':
      improved = improveWeakAction(original)
      explanation = 'Replaced weak action verb with stronger alternative'
      break

    case 'passive_voice':
      improved = convertToActive(original)
      explanation = 'Converted from passive to active voice'
      break

    case 'personal_pronoun':
      improved = removePersonalPronouns(original)
      explanation = 'Removed personal pronouns and started with action verb'
      break

    case 'missing_punctuation':
      improved = addPunctuation(original)
      explanation = 'Added proper punctuation'
      break

    case 'redundant_words':
      improved = removeRedundantWords(original)
      explanation = 'Removed unnecessary qualifier words'
      break

    case 'vague_quantifier':
      improved = improveMeasurements(original)
      explanation = 'Made measurements more specific'
      break

    default:
      explanation = 'General improvement applied'
  }

  return {
    improved: improved.trim(),
    explanation,
    changesMade: improved !== original
  }
}

/**
 * Analyze complete resume and return comprehensive feedback
 */
export function analyzeResume(resumeData) {
  const analysis = {
    score: 0,
    issues: [],
    strengths: [],
    recommendations: []
  }

  if (!resumeData) {
    return { ...analysis, score: 0, issues: [{ type: 'no_data', message: 'No resume data provided' }] }
  }

  // Check sections
  const missingSections = detectMissingSections(resumeData.sections)
  analysis.issues.push(...missingSections)

  // Analyze text content
  if (resumeData.extractedText) {
    const grammarIssues = detectGrammarIssues(resumeData.extractedText)
    analysis.issues.push(...grammarIssues)
  }

  // Analyze bullets in each section
  Object.entries(resumeData.sections || {}).forEach(([sectionKey, section]) => {
    if (section && section.bullets) {
      const bulletIssues = detectWeakBullets(section.bullets)
      bulletIssues.forEach(issue => {
        issue.section = sectionKey
      })
      analysis.issues.push(...bulletIssues)
    }
  })

  // Calculate score (0-100)
  const totalIssues = analysis.issues.length
  const highSeverityIssues = analysis.issues.filter(i => i.severity === 'high').length
  const mediumSeverityIssues = analysis.issues.filter(i => i.severity === 'medium').length

  analysis.score = Math.max(0, 100 - (highSeverityIssues * 15) - (mediumSeverityIssues * 8) - (totalIssues * 2))

  // Generate recommendations
  if (analysis.score < 60) {
    analysis.recommendations.push('Focus on fixing high-severity issues first')
  }
  if (highSeverityIssues > 0) {
    analysis.recommendations.push('Replace weak action verbs with stronger alternatives')
  }
  if (missingSections.length > 0) {
    analysis.recommendations.push('Add missing required sections to complete your resume')
  }

  return analysis
}

// Helper functions
function getContext(text, position, length) {
  const start = Math.max(0, position - 20)
  const end = Math.min(text.length, position + length + 20)
  return text.substring(start, end)
}

function generateGrammarSuggestions(text, type) {
  const suggestions = []

  switch (type) {
    case 'weak_action':
      const weakWord = text.toLowerCase().trim()
      if (STRONG_ACTION_VERBS[weakWord]) {
        suggestions.push(...STRONG_ACTION_VERBS[weakWord])
      }
      break
    case 'passive_voice':
      suggestions.push('Convert to active voice', 'Start with action verb')
      break
    case 'personal_pronoun':
      suggestions.push('Remove pronoun and start with verb', 'Use action-oriented language')
      break
  }

  return suggestions
}

function generateBulletSuggestions(bullet, type) {
  switch (type) {
    case 'missing_metrics':
      return [
        'Add specific numbers or percentages',
        'Include timeframes (e.g., "over 6 months")',
        'Quantify the scope (e.g., "for 50+ clients")'
      ]
    case 'too_short':
      return [
        'Add the method or approach used',
        'Include the result or impact achieved',
        'Specify the scope or scale of work'
      ]
    default:
      return ['Make bullet more specific and impactful']
  }
}

function improveWeakAction(text) {
  let improved = text

  Object.entries(STRONG_ACTION_VERBS).forEach(([weak, strong]) => {
    const regex = new RegExp(`\\b${weak}\\b`, 'gi')
    if (regex.test(improved)) {
      const replacement = strong[Math.floor(Math.random() * strong.length)]
      improved = improved.replace(regex, replacement)
    }
  })

  return improved
}

function convertToActive(text) {
  return text
    .replace(/\bwas\s+(\w+ed)\b/gi, '$1')
    .replace(/\bwere\s+(\w+ed)\b/gi, '$1')
    .replace(/\bbeing\s+(\w+ed)\b/gi, '$1')
    .replace(/\bbeen\s+(\w+ed)\b/gi, '$1')
}

function removePersonalPronouns(text) {
  return text
    .replace(/^(I |Me |My )/i, '')
    .replace(/\b(I|me|my|myself)\b/gi, '')
    .trim()
}

function addPunctuation(text) {
  if (!/[.!?]$/.test(text.trim())) {
    return text.trim() + '.'
  }
  return text
}

function removeRedundantWords(text) {
  return text.replace(/\b(very|really|quite|just|actually|basically|literally)\s+/gi, '')
}

function improveMeasurements(text) {
  return text
    .replace(/\bvarious\b/gi, 'multiple')
    .replace(/\bmany\b/gi, 'numerous')
    .replace(/\bseveral\b/gi, 'multiple')
    .replace(/\bsome\b/gi, 'select')
}

// Export all functions
export default {
  detectGrammarIssues,
  detectWeakBullets,
  detectMissingSections,
  generateImprovement,
  analyzeResume
}