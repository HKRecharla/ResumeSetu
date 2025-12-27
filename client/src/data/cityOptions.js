/**
 * City Options for Resume Builder
 * Top cities in India
 */

export const cities = [
  { value: 'mumbai', label: 'Mumbai, Maharashtra' },
  { value: 'delhi', label: 'Delhi, NCR' },
  { value: 'bangalore', label: 'Bangalore, Karnataka' },
  { value: 'hyderabad', label: 'Hyderabad, Telangana' },
  { value: 'chennai', label: 'Chennai, Tamil Nadu' },
  { value: 'kolkata', label: 'Kolkata, West Bengal' },
  { value: 'pune', label: 'Pune, Maharashtra' },
  { value: 'ahmedabad', label: 'Ahmedabad, Gujarat' },
  { value: 'jaipur', label: 'Jaipur, Rajasthan' },
  { value: 'lucknow', label: 'Lucknow, Uttar Pradesh' },
  { value: 'kanpur', label: 'Kanpur, Uttar Pradesh' },
  { value: 'nagpur', label: 'Nagpur, Maharashtra' },
  { value: 'indore', label: 'Indore, Madhya Pradesh' },
  { value: 'thane', label: 'Thane, Maharashtra' },
  { value: 'bhopal', label: 'Bhopal, Madhya Pradesh' },
  { value: 'visakhapatnam', label: 'Visakhapatnam, Andhra Pradesh' },
  { value: 'patna', label: 'Patna, Bihar' },
  { value: 'vadodara', label: 'Vadodara, Gujarat' },
  { value: 'ghaziabad', label: 'Ghaziabad, Uttar Pradesh' },
  { value: 'ludhiana', label: 'Ludhiana, Punjab' },
  { value: 'agra', label: 'Agra, Uttar Pradesh' },
  { value: 'nashik', label: 'Nashik, Maharashtra' },
  { value: 'faridabad', label: 'Faridabad, Haryana' },
  { value: 'meerut', label: 'Meerut, Uttar Pradesh' },
  { value: 'rajkot', label: 'Rajkot, Gujarat' },
  { value: 'varanasi', label: 'Varanasi, Uttar Pradesh' },
  { value: 'srinagar', label: 'Srinagar, Jammu & Kashmir' },
  { value: 'aurangabad', label: 'Aurangabad, Maharashtra' },
  { value: 'dhanbad', label: 'Dhanbad, Jharkhand' },
  { value: 'amritsar', label: 'Amritsar, Punjab' },
  { value: 'allahabad', label: 'Prayagraj, Uttar Pradesh' },
  { value: 'ranchi', label: 'Ranchi, Jharkhand' },
  { value: 'howrah', label: 'Howrah, West Bengal' },
  { value: 'coimbatore', label: 'Coimbatore, Tamil Nadu' },
  { value: 'jabalpur', label: 'Jabalpur, Madhya Pradesh' },
  { value: 'gwalior', label: 'Gwalior, Madhya Pradesh' },
  { value: 'vijayawada', label: 'Vijayawada, Andhra Pradesh' },
  { value: 'jodhpur', label: 'Jodhpur, Rajasthan' },
  { value: 'madurai', label: 'Madurai, Tamil Nadu' },
  { value: 'raipur', label: 'Raipur, Chhattisgarh' },
  { value: 'kota', label: 'Kota, Rajasthan' },
  { value: 'chandigarh', label: 'Chandigarh' },
  { value: 'guwahati', label: 'Guwahati, Assam' },
  { value: 'solapur', label: 'Solapur, Maharashtra' },
  { value: 'hubli', label: 'Hubli, Karnataka' },
  { value: 'mysore', label: 'Mysore, Karnataka' },
  { value: 'tiruchirappalli', label: 'Tiruchirappalli, Tamil Nadu' },
  { value: 'bareilly', label: 'Bareilly, Uttar Pradesh' },
  { value: 'noida', label: 'Noida, Uttar Pradesh' },
  { value: 'gurugram', label: 'Gurugram, Haryana' },
  { value: 'other', label: 'Other' }
]

// Languages spoken in India
export const languages = [
  { id: 'hindi', label: 'Hindi' },
  { id: 'english', label: 'English' },
  { id: 'telugu', label: 'Telugu' },
  { id: 'tamil', label: 'Tamil' },
  { id: 'marathi', label: 'Marathi' },
  { id: 'bengali', label: 'Bengali' },
  { id: 'gujarati', label: 'Gujarati' },
  { id: 'kannada', label: 'Kannada' },
  { id: 'malayalam', label: 'Malayalam' },
  { id: 'punjabi', label: 'Punjabi' },
  { id: 'odia', label: 'Odia' },
  { id: 'assamese', label: 'Assamese' },
  { id: 'urdu', label: 'Urdu' }
]

// Common hobbies
export const hobbies = [
  { id: 'reading', label: 'Reading' },
  { id: 'sports', label: 'Sports' },
  { id: 'music', label: 'Music' },
  { id: 'travelling', label: 'Travelling' },
  { id: 'photography', label: 'Photography' },
  { id: 'cooking', label: 'Cooking' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'writing', label: 'Writing' },
  { id: 'volunteering', label: 'Volunteering' },
  { id: 'dancing', label: 'Dancing' },
  { id: 'painting', label: 'Painting / Art' },
  { id: 'yoga', label: 'Yoga / Meditation' }
]

// Duration options for internships
export const durations = [
  { value: '1_month', label: '1 Month' },
  { value: '2_months', label: '2 Months' },
  { value: '3_months', label: '3 Months' },
  { value: '6_months', label: '6 Months' },
  { value: '1_year', label: '1 Year' },
  { value: 'ongoing', label: 'Ongoing' }
]

// Responsibility checkboxes for experience
export const responsibilities = [
  { id: 'assisted_team', label: 'Assisted team members', bullet: 'Assisted team members with daily tasks and project deliverables' },
  { id: 'completed_tasks', label: 'Completed assigned tasks', bullet: 'Successfully completed assigned tasks within deadlines' },
  { id: 'learned_tools', label: 'Learned new tools', bullet: 'Quickly learned and adapted to new tools and technologies' },
  { id: 'customer_queries', label: 'Handled customer queries', bullet: 'Handled customer queries and provided timely resolutions' },
  { id: 'prepared_reports', label: 'Prepared reports', bullet: 'Prepared detailed reports and documentation' },
  { id: 'worked_independently', label: 'Worked independently', bullet: 'Demonstrated ability to work independently with minimal supervision' },
  { id: 'coordinated', label: 'Coordinated with teams', bullet: 'Coordinated effectively with cross-functional teams' },
  { id: 'quality_check', label: 'Performed quality checks', bullet: 'Performed quality checks to ensure standards compliance' }
]

export default {
  cities,
  languages,
  hobbies,
  durations,
  responsibilities
}
