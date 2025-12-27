/**
 * Local Storage Utility Functions
 * Handles data persistence with error handling
 */

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to store (will be JSON stringified)
 */
export function saveToStorage(key, value) {
  try {
    const serialized = JSON.stringify(value)
    localStorage.setItem(key, serialized)
    return true
  } catch (error) {
    console.error(`Error saving to localStorage [${key}]:`, error)
    return false
  }
}

/**
 * Get data from localStorage
 * @param {string} key - Storage key
 * @returns {any} Parsed value or null
 */
export function getFromStorage(key) {
  try {
    const item = localStorage.getItem(key)
    if (item === null) return null
    return JSON.parse(item)
  } catch (error) {
    console.error(`Error reading from localStorage [${key}]:`, error)
    return null
  }
}

/**
 * Remove item from localStorage
 * @param {string} key - Storage key
 */
export function removeFromStorage(key) {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error(`Error removing from localStorage [${key}]:`, error)
    return false
  }
}

/**
 * Clear all ResumeSetu data from localStorage
 */
export function clearAllResumeSetuData() {
  const keysToRemove = Object.values({
    FLOW: 'resumesetu_flow',
    LANGUAGE: 'resumesetu_language',
    RESUME_DATA: 'resumesetu_resume_data',
    DOWNLOADS: 'resumesetu_downloads',
    IS_PREMIUM: 'resumesetu_is_premium',
    DRAFT_STEP: 'resumesetu_draft_step'
  })
  
  keysToRemove.forEach(key => {
    localStorage.removeItem(key)
  })
}

/**
 * Check if localStorage is available
 */
export function isStorageAvailable() {
  try {
    const test = '__storage_test__'
    localStorage.setItem(test, test)
    localStorage.removeItem(test)
    return true
  } catch (e) {
    return false
  }
}
