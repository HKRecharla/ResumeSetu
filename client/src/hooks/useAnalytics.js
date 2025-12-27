import { useEffect, useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import {
  trackPageView,
  trackFeatureUsage,
  trackTemplateInteraction,
  getAnalyticsSummary
} from '../services/analytics'

/**
 * Hook for analytics tracking
 */
export function useAnalytics() {
  const location = useLocation()

  // Auto-track page views when location changes
  useEffect(() => {
    const pageName = location.pathname
    const searchParams = new URLSearchParams(location.search)

    const metadata = {
      path: location.pathname,
      search: location.search,
      hash: location.hash,
      state: location.state
    }

    // Add query parameters as metadata
    for (let [key, value] of searchParams.entries()) {
      metadata[`param_${key}`] = value
    }

    trackPageView(pageName, metadata)
  }, [location])

  // Memoized tracking functions
  const trackFeature = useCallback((feature, action, data) => {
    trackFeatureUsage(feature, action, data)
  }, [])

  const trackTemplate = useCallback((templateId, action) => {
    trackTemplateInteraction(templateId, action)
  }, [])

  const trackDownload = useCallback((format, templateId, isPremium) => {
    trackFeature('download', 'initiate', {
      format,
      templateId,
      isPremium,
      page: location.pathname
    })
  }, [location.pathname])

  const trackTemplateSelect = useCallback((templateId, templateName) => {
    trackTemplate(templateId, 'select')
    trackFeature('template', 'select', {
      templateId,
      templateName,
      page: location.pathname
    })
  }, [location.pathname])

  const trackFormSubmission = useCallback((formType, step, data) => {
    trackFeature('form', 'submit', {
      formType,
      step,
      ...data,
      page: location.pathname
    })
  }, [location.pathname])

  const trackUserAction = useCallback((action, context) => {
    trackFeature('user_action', action, {
      context,
      page: location.pathname
    })
  }, [location.pathname])

  return {
    trackFeature,
    trackTemplate,
    trackDownload,
    trackTemplateSelect,
    trackFormSubmission,
    trackUserAction,
    getAnalyticsSummary
  }
}

export default useAnalytics