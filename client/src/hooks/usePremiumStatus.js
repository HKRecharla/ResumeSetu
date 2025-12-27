import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEYS = {
  PREMIUM_STATUS: 'resumesetu_premium_status',
  DOWNLOAD_COUNT: 'resumesetu_download_count',
  PURCHASE_DATE: 'resumesetu_purchase_date'
}

const FREE_DOWNLOAD_LIMIT = 5
const FREE_SUGGESTIONS_LIMIT = 3

const PREMIUM_FEATURES = {
  UNLIMITED_DOWNLOADS: 'unlimited_downloads',
  NO_WATERMARK: 'no_watermark',
  FULL_SUGGESTIONS: 'full_suggestions',
  FORMAT_CONVERSION: 'format_conversion',
  PREMIUM_TEMPLATES: 'premium_templates',
  PRIORITY_SUPPORT: 'priority_support'
}

function usePremiumStatus() {
  const [isPremium, setIsPremium] = useState(false)
  const [downloadCount, setDownloadCount] = useState(0)
  const [loading, setLoading] = useState(true)

  // Initialize status from localStorage
  useEffect(() => {
    try {
      const premiumStatus = localStorage.getItem(STORAGE_KEYS.PREMIUM_STATUS)
      const downloadCountStr = localStorage.getItem(STORAGE_KEYS.DOWNLOAD_COUNT)

      setIsPremium(premiumStatus === 'true')
      setDownloadCount(parseInt(downloadCountStr || '0', 10))
    } catch (error) {
      console.error('Error loading premium status:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  // Save premium status to localStorage
  const setPremiumStatus = useCallback((status) => {
    try {
      localStorage.setItem(STORAGE_KEYS.PREMIUM_STATUS, status.toString())
      if (status) {
        localStorage.setItem(STORAGE_KEYS.PURCHASE_DATE, new Date().toISOString())
      }
      setIsPremium(status)
    } catch (error) {
      console.error('Error saving premium status:', error)
    }
  }, [])

  // Increment download count
  const incrementDownloads = useCallback(() => {
    const newCount = downloadCount + 1
    setDownloadCount(newCount)
    try {
      localStorage.setItem(STORAGE_KEYS.DOWNLOAD_COUNT, newCount.toString())
    } catch (error) {
      console.error('Error saving download count:', error)
    }
    return newCount
  }, [downloadCount])

  // Calculate remaining downloads for free users
  const downloadsRemaining = isPremium ? Infinity : Math.max(0, FREE_DOWNLOAD_LIMIT - downloadCount)

  // Check if user has access to a specific feature
  const checkAccess = useCallback((feature) => {
    if (isPremium) return true

    switch (feature) {
      case PREMIUM_FEATURES.UNLIMITED_DOWNLOADS:
        return downloadsRemaining > 0

      case PREMIUM_FEATURES.NO_WATERMARK:
        return downloadsRemaining > 0 // First 5 downloads are without watermark

      case PREMIUM_FEATURES.FULL_SUGGESTIONS:
        return false // Free users get limited suggestions

      case PREMIUM_FEATURES.FORMAT_CONVERSION:
        return true // Allow format conversion for all users

      case PREMIUM_FEATURES.PREMIUM_TEMPLATES:
        return false

      case PREMIUM_FEATURES.PRIORITY_SUPPORT:
        return false

      default:
        return true // Default to allowing access for unknown features
    }
  }, [isPremium, downloadsRemaining])

  // Check if user can download
  const canDownload = checkAccess(PREMIUM_FEATURES.UNLIMITED_DOWNLOADS)

  // Get suggested plan for user
  const getSuggestedPlan = useCallback(() => {
    return {
      name: 'ResumeSetu Premium',
      price: 99,
      currency: 'INR',
      features: [
        'Unlimited downloads',
        'No watermark on PDFs',
        'Complete resume analysis',
        'All suggestion types',
        'Format conversion (Word, PDF)',
        'Premium templates access',
        'Priority customer support'
      ],
      savings: 'One-time payment, lifetime access'
    }
  }, [])

  // Show paywall modal/redirect
  const showPaywall = useCallback((feature) => {
    const featureNames = {
      [PREMIUM_FEATURES.UNLIMITED_DOWNLOADS]: 'unlimited downloads',
      [PREMIUM_FEATURES.FULL_SUGGESTIONS]: 'complete resume analysis',
      [PREMIUM_FEATURES.FORMAT_CONVERSION]: 'format conversion',
      [PREMIUM_FEATURES.PREMIUM_TEMPLATES]: 'premium templates',
      [PREMIUM_FEATURES.NO_WATERMARK]: 'watermark-free downloads'
    }

    return {
      show: true,
      feature: featureNames[feature] || 'premium features',
      plan: getSuggestedPlan(),
      message: `Unlock ${featureNames[feature]} with ResumeSetu Premium`
    }
  }, [getSuggestedPlan])

  // Get limited suggestions for free users
  const getLimitedSuggestions = useCallback((suggestions) => {
    if (isPremium || !Array.isArray(suggestions)) {
      return suggestions
    }

    // For free users, show only first 3 suggestions and add upgrade prompt
    const limitedSuggestions = suggestions.slice(0, FREE_SUGGESTIONS_LIMIT)

    if (suggestions.length > FREE_SUGGESTIONS_LIMIT) {
      limitedSuggestions.push({
        id: 'premium-upgrade',
        type: 'upgrade_prompt',
        section: 'premium',
        original: '',
        improved: '',
        description: `View ${suggestions.length - FREE_SUGGESTIONS_LIMIT} more suggestions with Premium`,
        severity: 'premium',
        isPremiumPrompt: true
      })
    }

    return limitedSuggestions
  }, [isPremium])

  // Get purchase info
  const getPurchaseInfo = useCallback(() => {
    if (!isPremium) return null

    try {
      const purchaseDate = localStorage.getItem(STORAGE_KEYS.PURCHASE_DATE)
      return {
        isPremium: true,
        purchaseDate: purchaseDate ? new Date(purchaseDate) : null,
        plan: 'ResumeSetu Premium'
      }
    } catch (error) {
      console.error('Error getting purchase info:', error)
      return null
    }
  }, [isPremium])

  // Reset to free status (for testing)
  const resetToFree = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEYS.PREMIUM_STATUS)
      localStorage.removeItem(STORAGE_KEYS.PURCHASE_DATE)
      setIsPremium(false)
    } catch (error) {
      console.error('Error resetting to free:', error)
    }
  }, [])

  return {
    // Status
    isPremium,
    loading,
    downloadsRemaining,
    downloadCount,
    canDownload,

    // Actions
    setPremiumStatus,
    incrementDownloads,
    checkAccess,
    showPaywall,
    getLimitedSuggestions,

    // Info
    getPurchaseInfo,
    getSuggestedPlan,

    // Constants
    PREMIUM_FEATURES,
    FREE_DOWNLOAD_LIMIT,
    FREE_SUGGESTIONS_LIMIT,

    // Development
    resetToFree
  }
}

export default usePremiumStatus