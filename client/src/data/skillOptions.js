/**
 * Skill Options for Resume Builder
 * Organized by category with professional mappings
 */

export const technicalSkills = [
  { id: 'ms_office', label: 'MS Office', bullet: 'Proficient in Microsoft Office Suite (Word, Excel, PowerPoint)' },
  { id: 'basic_computer', label: 'Basic Computer', bullet: 'Strong computer literacy and digital skills' },
  { id: 'internet_email', label: 'Internet & Email', bullet: 'Proficient in internet navigation and email communication' },
  { id: 'data_entry', label: 'Data Entry', bullet: 'Accurate data entry and record management skills' },
  { id: 'excel_advanced', label: 'Excel (Advanced)', bullet: 'Advanced Excel skills including formulas, pivot tables, and data analysis' },
  { id: 'typing_english', label: 'Typing (English)', bullet: 'Fast and accurate English typing skills' },
  { id: 'typing_hindi', label: 'Typing (Hindi)', bullet: 'Proficient in Hindi typing' },
  { id: 'tally', label: 'Tally', bullet: 'Experience with Tally accounting software' },
  { id: 'autocad', label: 'AutoCAD', bullet: 'Proficient in AutoCAD for technical drawing' },
  { id: 'photoshop', label: 'Photoshop', bullet: 'Adobe Photoshop skills for image editing' },
  { id: 'html_css', label: 'HTML/CSS', bullet: 'Basic web development skills in HTML and CSS' },
  { id: 'python_basic', label: 'Python (Basic)', bullet: 'Foundational Python programming knowledge' },
  { id: 'sql_basic', label: 'SQL (Basic)', bullet: 'Basic database querying skills with SQL' },
  { id: 'google_workspace', label: 'Google Workspace', bullet: 'Proficient in Google Workspace tools (Docs, Sheets, Drive)' }
]

export const softSkills = [
  { id: 'communication', label: 'Communication', bullet: 'Strong verbal and written communication skills' },
  { id: 'teamwork', label: 'Teamwork', bullet: 'Effective team collaboration and cooperation' },
  { id: 'time_management', label: 'Time Management', bullet: 'Excellent time management and organizational skills' },
  { id: 'problem_solving', label: 'Problem Solving', bullet: 'Analytical thinking and problem-solving abilities' },
  { id: 'customer_service', label: 'Customer Service', bullet: 'Customer-focused with excellent service skills' },
  { id: 'leadership', label: 'Leadership', bullet: 'Leadership capabilities with team motivation skills' },
  { id: 'adaptability', label: 'Adaptability', bullet: 'Quick learner who adapts well to new environments' },
  { id: 'attention_detail', label: 'Attention to Detail', bullet: 'Meticulous attention to detail and accuracy' },
  { id: 'critical_thinking', label: 'Critical Thinking', bullet: 'Strong critical thinking and decision-making skills' },
  { id: 'presentation', label: 'Presentation Skills', bullet: 'Confident presentation and public speaking abilities' },
  { id: 'multitasking', label: 'Multitasking', bullet: 'Ability to handle multiple tasks efficiently' },
  { id: 'work_pressure', label: 'Work Under Pressure', bullet: 'Performs well under pressure and tight deadlines' }
]

// Domain-specific skills based on education stream
export const domainSkills = {
  commerce: [
    { id: 'accounting', label: 'Accounting', bullet: 'Sound knowledge of accounting principles and practices' },
    { id: 'gst_filing', label: 'GST Filing', bullet: 'Experience with GST filing and compliance' },
    { id: 'banking_basics', label: 'Banking Basics', bullet: 'Understanding of banking operations and procedures' },
    { id: 'financial_analysis', label: 'Financial Analysis', bullet: 'Basic financial analysis and reporting skills' },
    { id: 'bookkeeping', label: 'Bookkeeping', bullet: 'Accurate bookkeeping and ledger maintenance' }
  ],
  engineering: [
    { id: 'technical_drawing', label: 'Technical Drawing', bullet: 'Proficient in technical drawing and documentation' },
    { id: 'quality_check', label: 'Quality Check', bullet: 'Quality control and inspection experience' },
    { id: 'machine_operation', label: 'Machine Operation', bullet: 'Experience in machine operation and maintenance' },
    { id: 'project_management', label: 'Project Management', bullet: 'Project planning and execution skills' },
    { id: 'safety_protocols', label: 'Safety Protocols', bullet: 'Knowledge of workplace safety standards' }
  ],
  science: [
    { id: 'lab_skills', label: 'Laboratory Skills', bullet: 'Hands-on laboratory experience and techniques' },
    { id: 'data_analysis', label: 'Data Analysis', bullet: 'Scientific data analysis and interpretation' },
    { id: 'research', label: 'Research', bullet: 'Research methodology and documentation' },
    { id: 'report_writing', label: 'Report Writing', bullet: 'Technical and scientific report writing' }
  ],
  arts: [
    { id: 'content_writing', label: 'Content Writing', bullet: 'Creative content writing and copywriting' },
    { id: 'research_docs', label: 'Research & Documentation', bullet: 'Research skills and documentation' },
    { id: 'editing', label: 'Editing & Proofreading', bullet: 'Editing and proofreading expertise' },
    { id: 'social_media', label: 'Social Media', bullet: 'Social media management and content creation' }
  ],
  general: [
    { id: 'filing', label: 'Filing & Documentation', bullet: 'Organized filing and documentation skills' },
    { id: 'inventory', label: 'Inventory Management', bullet: 'Inventory tracking and management' },
    { id: 'scheduling', label: 'Scheduling', bullet: 'Appointment scheduling and calendar management' },
    { id: 'reception', label: 'Front Desk/Reception', bullet: 'Front desk and visitor management experience' }
  ]
}

// Map education streams to domain skill categories
export const streamToDomain = {
  'Commerce': 'commerce',
  'Accounting': 'commerce',
  'Business': 'commerce',
  'Finance': 'commerce',
  'Computer Science': 'engineering',
  'Information Technology': 'engineering',
  'Mechanical': 'engineering',
  'Electrical': 'engineering',
  'Civil': 'engineering',
  'Electronics': 'engineering',
  'Science': 'science',
  'Physics': 'science',
  'Chemistry': 'science',
  'Biology': 'science',
  'Arts': 'arts',
  'Humanities': 'arts',
  'English': 'arts',
  'Mass Communication': 'arts',
  'default': 'general'
}

/**
 * Get domain skills based on education stream
 */
export function getDomainSkills(stream) {
  const domain = streamToDomain[stream] || 'general'
  return domainSkills[domain] || domainSkills.general
}

/**
 * Convert selected skill IDs to professional bullet points
 */
export function getSkillBullets(selectedIds, skillList) {
  return selectedIds
    .map(id => {
      const skill = skillList.find(s => s.id === id)
      return skill ? skill.bullet : null
    })
    .filter(Boolean)
}

export default {
  technicalSkills,
  softSkills,
  domainSkills,
  getDomainSkills,
  getSkillBullets
}
