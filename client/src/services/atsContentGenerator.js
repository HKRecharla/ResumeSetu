/**
 * ATS-Optimized Content Generator
 * Generates resume content that passes ATS systems
 */

import { ACTION_VERBS } from './atsScoreCalculator';

// Professional summary templates by experience level
const SUMMARY_TEMPLATES = {
  fresher: [
    "Motivated {qualification} graduate with strong foundation in {skills}. Eager to apply academic knowledge and {softSkill} in a professional environment. Quick learner committed to delivering quality work.",
    "Recent {qualification} graduate seeking entry-level opportunity to leverage {skills} skills. Known for {softSkill} and ability to adapt quickly to new challenges.",
    "Detail-oriented {qualification} graduate with hands-on experience in {skills}. Strong {softSkill} with a passion for continuous learning and professional growth."
  ],
  experienced: [
    "Results-driven professional with {years}+ years of experience in {domain}. Proven track record in {skills}. Strong {softSkill} with ability to {achievement}.",
    "Dedicated {role} with expertise in {skills}. Demonstrated ability to {achievement} while maintaining high standards. Excellent {softSkill} skills."
  ]
};

// Bullet point templates for experiences
const BULLET_TEMPLATES = {
  // Internship/Job responsibilities mapped to professional bullets
  'assisted_team': [
    'Collaborated with cross-functional team members to achieve project deliverables',
    'Supported senior team members in daily operations and project execution',
    'Contributed to team efforts resulting in improved workflow efficiency'
  ],
  'completed_tasks': [
    'Successfully completed assigned tasks within established deadlines',
    'Delivered high-quality work consistently meeting project requirements',
    'Executed assigned responsibilities with attention to detail and accuracy'
  ],
  'learned_tools': [
    'Quickly mastered new tools and technologies to enhance productivity',
    'Demonstrated adaptability by learning and implementing new software systems',
    'Acquired proficiency in industry-standard tools and methodologies'
  ],
  'customer_queries': [
    'Resolved customer inquiries ensuring high satisfaction rates',
    'Handled customer communications professionally and efficiently',
    'Addressed client concerns promptly maintaining positive relationships'
  ],
  'prepared_reports': [
    'Prepared comprehensive reports and documentation for stakeholders',
    'Created detailed analytical reports to support decision-making',
    'Developed and maintained accurate records and documentation'
  ],
  'worked_independently': [
    'Demonstrated ability to work independently with minimal supervision',
    'Self-managed projects from initiation to completion',
    'Took initiative in identifying and resolving issues proactively'
  ],
  'coordinated': [
    'Coordinated effectively with multiple departments to ensure project success',
    'Facilitated communication between teams to streamline processes',
    'Managed cross-functional collaboration to meet organizational goals'
  ],
  'quality_check': [
    'Performed quality assurance checks ensuring standards compliance',
    'Implemented quality control measures to maintain product excellence',
    'Conducted thorough reviews to identify and rectify discrepancies'
  ]
};

// Skill to ATS-friendly phrase mapping
const SKILL_PHRASES = {
  'ms_office': 'Microsoft Office Suite (Word, Excel, PowerPoint)',
  'basic_computer': 'Computer Proficiency and Digital Literacy',
  'internet_email': 'Email Communication and Internet Research',
  'data_entry': 'Data Entry and Database Management',
  'excel_advanced': 'Advanced Excel (Pivot Tables, VLOOKUP, Macros)',
  'typing_english': 'Professional English Typing (40+ WPM)',
  'tally': 'Tally ERP Accounting Software',
  'communication': 'Verbal and Written Communication',
  'teamwork': 'Team Collaboration and Cooperation',
  'time_management': 'Time Management and Prioritization',
  'problem_solving': 'Analytical Problem-Solving',
  'leadership': 'Leadership and Team Management',
  'adaptability': 'Adaptability and Quick Learning'
};

/**
 * Generate ATS-optimized professional summary
 */
export function generateATSSummary(resumeData) {
  const { personal, education, skills, experience } = resumeData;

  const isExperienced = experience?.hasExperience && experience?.items?.length > 0;
  const templates = isExperienced ? SUMMARY_TEMPLATES.experienced : SUMMARY_TEMPLATES.fresher;

  // Select random template
  const template = templates[Math.floor(Math.random() * templates.length)];

  // Get top skills
  const topTechnical = skills?.technical?.slice(0, 2) || [];
  const topSoft = skills?.soft?.[0] || 'dedication';

  const skillNames = topTechnical
    .map(id => SKILL_PHRASES[id] || id.replace(/_/g, ' '))
    .join(' and ');

  const softSkillName = SKILL_PHRASES[topSoft] || topSoft.replace(/_/g, ' ');

  // Build summary
  let summary = template
    .replace('{qualification}', formatQualification(education?.qualification))
    .replace('{skills}', skillNames || 'technical')
    .replace('{softSkill}', softSkillName.toLowerCase())
    .replace('{domain}', getDomain(education?.stream))
    .replace('{years}', '1')
    .replace('{role}', 'professional')
    .replace('{achievement}', 'deliver results');

  return summary;
}

/**
 * Generate ATS-optimized skill bullets
 */
export function generateATSSkillBullets(selectedSkillIds, category) {
  return selectedSkillIds.map(id => {
    return SKILL_PHRASES[id] || id.replace(/_/g, ' ');
  });
}

/**
 * Generate ATS-optimized experience bullets
 */
export function generateATSExperienceBullets(responsibilityIds) {
  const bullets = [];

  responsibilityIds.forEach(id => {
    const templates = BULLET_TEMPLATES[id];
    if (templates && templates.length > 0) {
      // Pick first template (most professional)
      bullets.push(templates[0]);
    }
  });

  // Add action verb if missing
  return bullets.map(bullet => {
    const startsWithAction = ACTION_VERBS.some(verb =>
      bullet.toLowerCase().startsWith(verb)
    );
    if (!startsWithAction) {
      return bullet.charAt(0).toUpperCase() + bullet.slice(1);
    }
    return bullet;
  });
}

/**
 * Format skills for ATS parsing
 */
export function formatSkillsForATS(skills) {
  const formatted = {
    technical: [],
    soft: [],
    domain: []
  };

  // Technical skills - use full phrases
  skills.technical?.forEach(id => {
    formatted.technical.push(SKILL_PHRASES[id] || id.replace(/_/g, ' '));
  });

  // Soft skills
  skills.soft?.forEach(id => {
    formatted.soft.push(SKILL_PHRASES[id] || id.replace(/_/g, ' '));
  });

  // Domain skills
  skills.domain?.forEach(id => {
    formatted.domain.push(id.replace(/_/g, ' '));
  });

  return formatted;
}

/**
 * Format education for ATS
 */
export function formatEducationForATS(education) {
  const qualification = formatQualification(education.qualification);
  const stream = education.stream?.replace(/_/g, ' ') || '';

  return {
    degree: stream ? `${qualification} in ${stream}` : qualification,
    institution: education.institution || '',
    year: education.year || '',
    score: formatScore(education.score)
  };
}

// Helper functions
function formatQualification(qual) {
  const mapping = {
    '10th': 'Secondary School (Class 10)',
    '12th': 'Higher Secondary (Class 12)',
    'diploma': 'Diploma',
    'iti': 'ITI Certificate',
    'graduate': "Bachelor's Degree",
    'postgraduate': "Master's Degree",
    'phd': 'Doctorate (PhD)'
  };
  return mapping[qual] || qual || 'Graduate';
}

function formatScore(score) {
  if (!score) return '';
  if (score.includes('%') || score.includes('CGPA')) return score;
  if (parseFloat(score) <= 10) return `${score} CGPA`;
  return `${score}%`;
}

function getDomain(stream) {
  if (!stream) return 'technology';
  if (stream.includes('commerce') || stream.includes('bcom')) return 'commerce';
  if (stream.includes('science') || stream.includes('bsc')) return 'science';
  if (stream.includes('tech') || stream.includes('engineering')) return 'technology';
  if (stream.includes('arts') || stream.includes('ba')) return 'humanities';
  return 'professional services';
}

export default {
  generateATSSummary,
  generateATSSkillBullets,
  generateATSExperienceBullets,
  formatSkillsForATS,
  formatEducationForATS
};