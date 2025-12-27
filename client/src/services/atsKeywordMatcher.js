/**
 * ATS Keyword Matcher
 * Matches resume content against job descriptions
 */

// Common job keywords by category
const JOB_KEYWORDS = {
  general: [
    'communication', 'teamwork', 'leadership', 'problem solving',
    'time management', 'organization', 'attention to detail',
    'customer service', 'analytical', 'microsoft office'
  ],
  technical: [
    'programming', 'software', 'database', 'analysis', 'testing',
    'development', 'design', 'implementation', 'troubleshooting',
    'documentation', 'project management', 'agile', 'scrum'
  ],
  commerce: [
    'accounting', 'finance', 'taxation', 'gst', 'audit',
    'bookkeeping', 'tally', 'excel', 'reporting', 'compliance',
    'banking', 'invoicing', 'reconciliation'
  ],
  fresher: [
    'quick learner', 'eager', 'motivated', 'adaptable',
    'academic', 'graduate', 'internship', 'project',
    'training', 'certification', 'coursework'
  ]
};

/**
 * Extract keywords from job description
 */
export function extractJobKeywords(jobDescription) {
  if (!jobDescription) return [];

  const text = jobDescription.toLowerCase();
  const words = text.split(/\s+/);
  const keywords = new Set();

  // Find matching keywords
  Object.values(JOB_KEYWORDS).flat().forEach(keyword => {
    if (text.includes(keyword.toLowerCase())) {
      keywords.add(keyword);
    }
  });

  // Extract capitalized words (likely important terms)
  const capitalizedPattern = /\b[A-Z][a-z]+\b/g;
  const capitalizedWords = jobDescription.match(capitalizedPattern) || [];
  capitalizedWords.forEach(word => {
    if (word.length > 3) {
      keywords.add(word.toLowerCase());
    }
  });

  return Array.from(keywords);
}

/**
 * Match resume against job keywords
 */
export function matchKeywords(resumeData, jobKeywords) {
  const resumeText = extractResumeText(resumeData).toLowerCase();

  const matched = [];
  const missing = [];

  jobKeywords.forEach(keyword => {
    if (resumeText.includes(keyword.toLowerCase())) {
      matched.push(keyword);
    } else {
      missing.push(keyword);
    }
  });

  const matchPercentage = jobKeywords.length > 0
    ? Math.round((matched.length / jobKeywords.length) * 100)
    : 0;

  return {
    matched,
    missing,
    matchPercentage,
    suggestions: generateKeywordSuggestions(missing)
  };
}

/**
 * Generate suggestions for missing keywords
 */
function generateKeywordSuggestions(missingKeywords) {
  return missingKeywords.slice(0, 5).map(keyword => ({
    keyword,
    suggestion: `Consider adding "${keyword}" to your skills or experience`
  }));
}

/**
 * Extract all text from resume
 */
function extractResumeText(resumeData) {
  const parts = [
    resumeData.personal?.name,
    resumeData.generatedSummary,
    ...(resumeData.skills?.technical || []),
    ...(resumeData.skills?.soft || []),
    ...(resumeData.skills?.domain || []),
    resumeData.education?.qualification,
    resumeData.education?.stream,
    resumeData.education?.institution,
    ...(resumeData.experience?.items?.map(e => e.title) || []),
    ...(resumeData.experience?.items?.flatMap(e => e.responsibilities) || []),
    ...(resumeData.additional?.languages || []),
    ...(resumeData.additional?.hobbies || [])
  ];

  return parts.filter(Boolean).join(' ');
}

/**
 * Suggest skills based on job description
 */
export function suggestSkillsFromJob(jobDescription, currentSkills) {
  const jobKeywords = extractJobKeywords(jobDescription);
  const suggestions = [];

  // Map keywords to our skill options
  const skillMapping = {
    'excel': 'excel_advanced',
    'microsoft office': 'ms_office',
    'communication': 'communication',
    'team': 'teamwork',
    'leadership': 'leadership',
    'problem': 'problem_solving',
    'time management': 'time_management',
    'customer': 'customer_service',
    'data entry': 'data_entry',
    'tally': 'tally'
  };

  jobKeywords.forEach(keyword => {
    Object.entries(skillMapping).forEach(([key, skillId]) => {
      if (keyword.includes(key) && !currentSkills.includes(skillId)) {
        suggestions.push(skillId);
      }
    });
  });

  return [...new Set(suggestions)];
}

export default {
  extractJobKeywords,
  matchKeywords,
  suggestSkillsFromJob,
  JOB_KEYWORDS
};