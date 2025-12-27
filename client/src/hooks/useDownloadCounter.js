import { useState, useEffect } from 'react'
import { FREE_TIER, STORAGE_KEYS } from '../constants'
import { getFromStorage, saveToStorage } from '../utils/localStorage'

/**
 * Hook to track and manage download counter for free users
 * @returns {Object} Download counter utilities
 */
export function useDownloadCounter() {
  const [downloadCount, setDownloadCount] = useState(() => {
    return getFromStorage(STORAGE_KEYS.DOWNLOADS) || 0
  })

  const [isPremium, setIsPremium] = useState(() => {
    return getFromStorage(STORAGE_KEYS.IS_PREMIUM) || false
  })

  // Persist download count changes
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.DOWNLOADS, downloadCount)
  }, [downloadCount])

  // Persist premium status changes
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.IS_PREMIUM, isPremium)
  }, [isPremium])

  const downloadsRemaining = isPremium ? Infinity : Math.max(0, FREE_TIER.MAX_DOWNLOADS - downloadCount)
  const canDownload = isPremium || downloadsRemaining > 0

  /**
   * Record a download (increment counter for free users)
   */
  const recordDownload = () => {
    if (!isPremium) {
      setDownloadCount(prev => prev + 1)
    }
  }

  /**
   * Reset download counter (admin function)
   */
  const resetDownloadCounter = () => {
    setDownloadCount(0)
  }

  /**
   * Set premium status
   */
  const setPremiumStatus = (status) => {
    setIsPremium(status)
  }

  /**
   * Get download status message
   */
  const getDownloadStatusMessage = () => {
    if (isPremium) {
      return 'Unlimited downloads available'
    }

    if (downloadsRemaining > 0) {
      return `${downloadsRemaining} free download${downloadsRemaining === 1 ? '' : 's'} remaining`
    }

    return 'No free downloads remaining. Upgrade to premium for unlimited downloads.'
  }

  /**
   * Check if user should see upgrade prompt
   */
  const shouldShowUpgradePrompt = () => {
    return !isPremium && downloadsRemaining <= 1
  }

  /**
   * Get remaining download percentage (for progress bars)
   */
  const getDownloadProgress = () => {
    if (isPremium) return 100

    return (downloadsRemaining / FREE_TIER.MAX_DOWNLOADS) * 100
  }

  return {
    // State
    downloadCount,
    downloadsRemaining,
    isPremium,
    canDownload,

    // Actions
    recordDownload,
    resetDownloadCounter,
    setPremiumStatus,

    // Utilities
    getDownloadStatusMessage,
    shouldShowUpgradePrompt,
    getDownloadProgress,

    // Constants
    maxFreeDownloads: FREE_TIER.MAX_DOWNLOADS
  }
}

export default useDownloadCounter