/**
 * Education Options for Resume Builder
 */

export const qualifications = [
  { value: '10th', label: '10th (SSC/SSLC)' },
  { value: '12th', label: '12th (HSC/Intermediate)' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'iti', label: 'ITI' },
  { value: 'graduate', label: 'Graduate (Bachelor\'s)' },
  { value: 'postgraduate', label: 'Post Graduate (Master\'s)' },
  { value: 'phd', label: 'PhD / Doctorate' }
]

// Streams based on qualification
export const streams = {
  '10th': [
    { value: 'general', label: 'General' }
  ],
  '12th': [
    { value: 'science_pcm', label: 'Science (PCM)' },
    { value: 'science_pcb', label: 'Science (PCB)' },
    { value: 'commerce', label: 'Commerce' },
    { value: 'arts', label: 'Arts / Humanities' },
    { value: 'vocational', label: 'Vocational' }
  ],
  'diploma': [
    { value: 'computer', label: 'Computer Engineering' },
    { value: 'mechanical', label: 'Mechanical Engineering' },
    { value: 'electrical', label: 'Electrical Engineering' },
    { value: 'civil', label: 'Civil Engineering' },
    { value: 'electronics', label: 'Electronics Engineering' },
    { value: 'automobile', label: 'Automobile Engineering' },
    { value: 'other', label: 'Other' }
  ],
  'iti': [
    { value: 'electrician', label: 'Electrician' },
    { value: 'fitter', label: 'Fitter' },
    { value: 'turner', label: 'Turner' },
    { value: 'welder', label: 'Welder' },
    { value: 'mechanic', label: 'Mechanic' },
    { value: 'copa', label: 'COPA (Computer)' },
    { value: 'stenographer', label: 'Stenographer' },
    { value: 'other', label: 'Other Trade' }
  ],
  'graduate': [
    { value: 'btech_cse', label: 'B.Tech - Computer Science' },
    { value: 'btech_it', label: 'B.Tech - Information Technology' },
    { value: 'btech_ece', label: 'B.Tech - Electronics' },
    { value: 'btech_mech', label: 'B.Tech - Mechanical' },
    { value: 'btech_civil', label: 'B.Tech - Civil' },
    { value: 'btech_electrical', label: 'B.Tech - Electrical' },
    { value: 'btech_other', label: 'B.Tech - Other' },
    { value: 'bca', label: 'BCA' },
    { value: 'bsc_cs', label: 'B.Sc - Computer Science' },
    { value: 'bsc_it', label: 'B.Sc - IT' },
    { value: 'bsc_general', label: 'B.Sc - General' },
    { value: 'bcom', label: 'B.Com' },
    { value: 'bba', label: 'BBA' },
    { value: 'ba', label: 'BA' },
    { value: 'llb', label: 'LLB' },
    { value: 'bpharma', label: 'B.Pharma' },
    { value: 'bdes', label: 'B.Des' },
    { value: 'other', label: 'Other' }
  ],
  'postgraduate': [
    { value: 'mtech', label: 'M.Tech' },
    { value: 'mca', label: 'MCA' },
    { value: 'mba', label: 'MBA' },
    { value: 'msc', label: 'M.Sc' },
    { value: 'mcom', label: 'M.Com' },
    { value: 'ma', label: 'MA' },
    { value: 'llm', label: 'LLM' },
    { value: 'other', label: 'Other' }
  ],
  'phd': [
    { value: 'phd', label: 'PhD' }
  ]
}

// Years for dropdown
export const completionYears = Array.from({ length: 10 }, (_, i) => {
  const year = new Date().getFullYear() - i + 2 // Current year + 2 future years
  return { value: String(year), label: String(year) }
})

/**
 * Get streams based on qualification
 */
export function getStreams(qualification) {
  return streams[qualification] || [{ value: 'general', label: 'General' }]
}

/**
 * Format education for resume
 */
export function formatEducation(educationData) {
  const { qualification, stream, institution, year, score } = educationData
  
  const qualLabel = qualifications.find(q => q.value === qualification)?.label || qualification
  const streamOptions = streams[qualification] || []
  const streamLabel = streamOptions.find(s => s.value === stream)?.label || stream
  
  return {
    degree: `${qualLabel}${streamLabel && streamLabel !== 'General' ? ` - ${streamLabel}` : ''}`,
    institution,
    year,
    score: score ? `${score}${score.includes('%') || score.includes('CGPA') ? '' : '%'}` : ''
  }
}

export default {
  qualifications,
  streams,
  completionYears,
  getStreams,
  formatEducation
}
