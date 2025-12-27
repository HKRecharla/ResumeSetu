/**
 * ATS Score Calculator
 * Analyzes resume and returns ATS compatibility score (0-100)
 */

// ATS scoring weights
const SCORING_WEIGHTS = {
  contactInfo: 15,        // Name, email, phone present
  sectionOrder: 10,       // Correct section ordering
  keywords: 25,           // Relevant keywords present
  formatting: 15,         // Clean formatting, no tables/graphics
  bulletPoints: 10,       // Action verbs, quantified achievements
  length: 10,             // Appropriate length (1-2 pages)
  fileFormat: 5,          // PDF or DOCX
  noErrors: 10            // No spelling/grammar issues
};

// Required sections for ATS
const REQUIRED_SECTIONS = [
  'contact',
  'summary',
  'skills',
  'experience',
  'education'
];

// ATS-friendly action verbs
const ACTION_VERBS = [
  'achieved', 'managed', 'developed', 'created', 'implemented',
  'improved', 'increased', 'reduced', 'led', 'coordinated',
  'designed', 'analyzed', 'resolved', 'trained', 'delivered',
  'organized', 'streamlined', 'launched', 'negotiated', 'generated',
  'executed', 'supervised', 'optimized', 'collaborated', 'facilitated',
  'established', 'maintained', 'enhanced', 'initiated', 'directed'
];

// Common ATS-blocking elements
const ATS_BLOCKERS = [
  'tables', 'columns', 'graphics', 'images', 'headers', 'footers',
  'text boxes', 'icons', 'charts', 'special characters', 'fancy fonts'
];

export function calculateATSScore(resumeData) {
  let score = 0;
  const issues = [];
  const suggestions = [];

  // 1. Contact Info Check (15 points)
  const contactScore = checkContactInfo(resumeData.personal);
  score += contactScore.points;
  issues.push(...contactScore.issues);

  // 2. Section Order Check (10 points)
  const sectionScore = checkSectionOrder(resumeData);
  score += sectionScore.points;
  issues.push(...sectionScore.issues);

  // 3. Keywords Check (25 points)
  const keywordScore = checkKeywords(resumeData);
  score += keywordScore.points;
  suggestions.push(...keywordScore.suggestions);

  // 4. Formatting Check (15 points)
  const formatScore = checkFormatting(resumeData);
  score += formatScore.points;
  issues.push(...formatScore.issues);

  // 5. Bullet Points Check (10 points)
  const bulletScore = checkBulletPoints(resumeData);
  score += bulletScore.points;
  suggestions.push(...bulletScore.suggestions);

  // 6. Length Check (10 points)
  const lengthScore = checkLength(resumeData);
  score += lengthScore.points;
  issues.push(...lengthScore.issues);

  // 7. Content Quality (10 points)
  const qualityScore = checkContentQuality(resumeData);
  score += qualityScore.points;
  suggestions.push(...qualityScore.suggestions);

  return {
    score: Math.round(score),
    grade: getGrade(score),
    issues,
    suggestions,
    breakdown: {
      contactInfo: contactScore.points,
      sectionOrder: sectionScore.points,
      keywords: keywordScore.points,
      formatting: formatScore.points,
      bulletPoints: bulletScore.points,
      length: lengthScore.points,
      quality: qualityScore.points
    }
  };
}

function checkContactInfo(personal) {
  let points = 0;
  const issues = [];

  if (personal?.name && personal.name.trim().length > 0) {
    points += 5;
  } else {
    issues.push({ type: 'error', message: 'Full name is missing' });
  }

  if (personal?.email && isValidEmail(personal.email)) {
    points += 5;
  } else {
    issues.push({ type: 'error', message: 'Valid email is required' });
  }

  if (personal?.phone && isValidPhone(personal.phone)) {
    points += 5;
  } else {
    issues.push({ type: 'error', message: 'Valid phone number is required' });
  }

  // Bonus checks
  if (personal?.linkedin) {
    points += 0; // LinkedIn is good but not scored
  }

  return { points: Math.min(points, 15), issues };
}

function checkSectionOrder(resumeData) {
  let points = 10;
  const issues = [];

  // Check if all required sections exist
  const hasSummary = resumeData.summary || resumeData.generatedSummary;
  const hasSkills = resumeData.skills?.technical?.length > 0 ||
                    resumeData.skills?.soft?.length > 0;
  const hasEducation = resumeData.education?.qualification;

  if (!hasSummary) {
    points -= 3;
    issues.push({ type: 'warning', message: 'Professional summary is recommended' });
  }

  if (!hasSkills) {
    points -= 4;
    issues.push({ type: 'error', message: 'Skills section is required' });
  }

  if (!hasEducation) {
    points -= 3;
    issues.push({ type: 'error', message: 'Education section is required' });
  }

  return { points: Math.max(points, 0), issues };
}

function checkKeywords(resumeData) {
  let points = 0;
  const suggestions = [];

  const allText = extractAllText(resumeData).toLowerCase();

  // Check for action verbs
  let actionVerbCount = 0;
  ACTION_VERBS.forEach(verb => {
    if (allText.includes(verb)) actionVerbCount++;
  });

  if (actionVerbCount >= 5) {
    points += 10;
  } else if (actionVerbCount >= 3) {
    points += 6;
    suggestions.push({
      type: 'tip',
      message: 'Use more action verbs like: achieved, managed, developed, implemented'
    });
  } else {
    points += 2;
    suggestions.push({
      type: 'warning',
      message: 'Add action verbs to describe your achievements'
    });
  }

  // Check for quantified achievements
  const hasNumbers = /\d+%|\d+\+|\₹\d+|\$\d+|\d+ (people|team|projects|clients)/i.test(allText);
  if (hasNumbers) {
    points += 10;
  } else {
    points += 3;
    suggestions.push({
      type: 'tip',
      message: 'Quantify achievements (e.g., "Increased sales by 20%", "Managed team of 5")'
    });
  }

  // Check skill density
  const skillCount = (resumeData.skills?.technical?.length || 0) +
                     (resumeData.skills?.soft?.length || 0) +
                     (resumeData.skills?.domain?.length || 0);

  if (skillCount >= 8) {
    points += 5;
  } else if (skillCount >= 5) {
    points += 3;
  } else {
    suggestions.push({
      type: 'warning',
      message: 'Add more relevant skills (aim for 8-12 skills)'
    });
  }

  return { points: Math.min(points, 25), suggestions };
}

function checkFormatting(resumeData) {
  // Since we control the output, formatting is always ATS-friendly
  return {
    points: 15,
    issues: []
  };
}

function checkBulletPoints(resumeData) {
  let points = 0;
  const suggestions = [];

  const experience = resumeData.experience?.items || [];

  if (experience.length === 0) {
    // Fresher - check if skills are well-described
    const skillCount = (resumeData.skills?.technical?.length || 0) +
                       (resumeData.skills?.soft?.length || 0);
    if (skillCount >= 6) {
      points += 10;
    } else {
      points += 5;
      suggestions.push({
        type: 'tip',
        message: 'Add more skills to strengthen your profile'
      });
    }
  } else {
    // Has experience - check bullet quality
    let hasResponsibilities = false;
    experience.forEach(exp => {
      if (exp.responsibilities && exp.responsibilities.length > 0) {
        hasResponsibilities = true;
      }
    });

    if (hasResponsibilities) {
      points += 10;
    } else {
      points += 4;
      suggestions.push({
        type: 'warning',
        message: 'Add specific responsibilities to your experience'
      });
    }
  }

  return { points, suggestions };
}

function checkLength(resumeData) {
  // Estimate word count
  const allText = extractAllText(resumeData);
  const wordCount = allText.split(/\s+/).length;

  if (wordCount >= 200 && wordCount <= 600) {
    return { points: 10, issues: [] };
  } else if (wordCount < 200) {
    return {
      points: 5,
      issues: [{ type: 'warning', message: 'Resume content seems too short. Add more details.' }]
    };
  } else {
    return {
      points: 7,
      issues: [{ type: 'tip', message: 'Consider condensing content to 1-2 pages' }]
    };
  }
}

function checkContentQuality(resumeData) {
  let points = 0;
  const suggestions = [];

  // Check for professional email
  const email = resumeData.personal?.email || '';
  if (email.includes('gmail') || email.includes('outlook') || email.includes('yahoo')) {
    points += 3;
  }
  if (!email.includes('123') && !email.includes('cool') && !email.includes('sexy')) {
    points += 2;
  } else {
    suggestions.push({
      type: 'warning',
      message: 'Use a professional email address'
    });
  }

  // Check name formatting
  const name = resumeData.personal?.name || '';
  if (name.split(' ').length >= 2) {
    points += 3;
  }

  // Check education details
  if (resumeData.education?.institution && resumeData.education?.year) {
    points += 2;
  }

  return { points: Math.min(points, 10), suggestions };
}

// Helper functions
function extractAllText(resumeData) {
  const parts = [
    resumeData.personal?.name,
    resumeData.summary,
    resumeData.generatedSummary,
    ...(resumeData.skills?.technical || []),
    ...(resumeData.skills?.soft || []),
    ...(resumeData.skills?.domain || []),
    resumeData.education?.qualification,
    resumeData.education?.stream,
    resumeData.education?.institution,
    ...(resumeData.experience?.items?.map(e => e.title) || []),
    ...(resumeData.experience?.items?.flatMap(e => e.responsibilities) || [])
  ];

  return parts.filter(Boolean).join(' ');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[\d\s\-\+\(\)]{10,}$/.test(phone);
}

function getGrade(score) {
  if (score >= 90) return { label: 'Excellent', color: 'green' };
  if (score >= 75) return { label: 'Good', color: 'blue' };
  if (score >= 60) return { label: 'Fair', color: 'yellow' };
  if (score >= 40) return { label: 'Needs Work', color: 'orange' };
  return { label: 'Poor', color: 'red' };
}

export { ACTION_VERBS, REQUIRED_SECTIONS, ATS_BLOCKERS };