/**
 * Analytics Service for ResumeSetu
 * Tracks page views, user interactions, and feature usage
 */

const STORAGE_KEYS = {
  PAGE_VIEWS: 'resumesetu_page_views',
  FEATURE_USAGE: 'resumesetu_feature_usage',
  USER_SESSIONS: 'resumesetu_user_sessions',
  TEMPLATE_VIEWS: 'resumesetu_template_views'
}

/**
 * Track page view
 * @param {string} page - Page path or name
 * @param {Object} metadata - Additional page metadata
 */
export function trackPageView(page, metadata = {}) {
  try {
    const pageViews = getPageViews()
    const timestamp = new Date().toISOString()

    const viewData = {
      page,
      timestamp,
      ...metadata,
      sessionId: getSessionId(),
      userAgent: navigator.userAgent,
      referrer: document.referrer || 'direct'
    }

    pageViews.push(viewData)

    // Keep only last 1000 page views to prevent storage overflow
    if (pageViews.length > 1000) {
      pageViews.splice(0, pageViews.length - 1000)
    }

    localStorage.setItem(STORAGE_KEYS.PAGE_VIEWS, JSON.stringify(pageViews))

    console.log('📊 Page view tracked:', page, metadata)
  } catch (error) {
    console.error('Failed to track page view:', error)
  }
}

/**
 * Track feature usage
 * @param {string} feature - Feature name
 * @param {string} action - Action performed
 * @param {Object} data - Additional data
 */
export function trackFeatureUsage(feature, action, data = {}) {
  try {
    const featureUsage = getFeatureUsage()
    const timestamp = new Date().toISOString()

    const usageData = {
      feature,
      action,
      timestamp,
      sessionId: getSessionId(),
      ...data
    }

    featureUsage.push(usageData)

    // Keep only last 500 feature usage events
    if (featureUsage.length > 500) {
      featureUsage.splice(0, featureUsage.length - 500)
    }

    localStorage.setItem(STORAGE_KEYS.FEATURE_USAGE, JSON.stringify(featureUsage))

    console.log('🎯 Feature usage tracked:', feature, action, data)
  } catch (error) {
    console.error('Failed to track feature usage:', error)
  }
}

/**
 * Track template views/selections
 * @param {string} templateId - Template ID
 * @param {string} action - 'view', 'select', 'preview'
 */
export function trackTemplateInteraction(templateId, action) {
  try {
    const templateViews = getTemplateViews()
    const key = `${templateId}_${action}`

    templateViews[key] = (templateViews[key] || 0) + 1

    localStorage.setItem(STORAGE_KEYS.TEMPLATE_VIEWS, JSON.stringify(templateViews))

    trackFeatureUsage('template', action, { templateId })
  } catch (error) {
    console.error('Failed to track template interaction:', error)
  }
}

/**
 * Get current session ID
 */
function getSessionId() {
  let sessionId = sessionStorage.getItem('resumesetu_session_id')
  if (!sessionId) {
    sessionId = 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
    sessionStorage.setItem('resumesetu_session_id', sessionId)
  }
  return sessionId
}

/**
 * Get all page views
 */
export function getPageViews() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.PAGE_VIEWS)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Failed to get page views:', error)
    return []
  }
}

/**
 * Get feature usage data
 */
export function getFeatureUsage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.FEATURE_USAGE)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Failed to get feature usage:', error)
    return []
  }
}

/**
 * Get template views data
 */
export function getTemplateViews() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.TEMPLATE_VIEWS)
    return stored ? JSON.parse(stored) : {}
  } catch (error) {
    console.error('Failed to get template views:', error)
    return {}
  }
}

/**
 * Get analytics summary
 */
export function getAnalyticsSummary() {
  const pageViews = getPageViews()
  const featureUsage = getFeatureUsage()
  const templateViews = getTemplateViews()

  // Calculate page view counts
  const pageViewCounts = pageViews.reduce((acc, view) => {
    acc[view.page] = (acc[view.page] || 0) + 1
    return acc
  }, {})

  // Calculate feature usage counts
  const featureUsageCounts = featureUsage.reduce((acc, usage) => {
    const key = `${usage.feature}_${usage.action}`
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})

  // Get most popular templates
  const popularTemplates = Object.entries(templateViews)
    .filter(([key]) => key.includes('_view'))
    .map(([key, count]) => ({
      templateId: key.replace('_view', ''),
      views: count
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10)

  return {
    totalPageViews: pageViews.length,
    uniquePages: Object.keys(pageViewCounts).length,
    pageViewCounts,
    totalFeatureUsage: featureUsage.length,
    featureUsageCounts,
    templateViews,
    popularTemplates,
    sessionCount: new Set(pageViews.map(v => v.sessionId)).size
  }
}

/**
 * Export analytics data (for admin/debugging)
 */
export function exportAnalyticsData() {
  return {
    pageViews: getPageViews(),
    featureUsage: getFeatureUsage(),
    templateViews: getTemplateViews(),
    summary: getAnalyticsSummary(),
    exportedAt: new Date().toISOString()
  }
}

/**
 * Clear all analytics data
 */
export function clearAnalyticsData() {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
    console.log('🧹 Analytics data cleared')
    return true
  } catch (error) {
    console.error('Failed to clear analytics data:', error)
    return false
  }
}

export default {
  trackPageView,
  trackFeatureUsage,
  trackTemplateInteraction,
  getPageViews,
  getFeatureUsage,
  getTemplateViews,
  getAnalyticsSummary,
  exportAnalyticsData,
  clearAnalyticsData
}