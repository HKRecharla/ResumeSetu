import { createContext, useContext, useState, useEffect } from 'react'
import { FREE_TIER, STORAGE_KEYS } from '../constants'
import { getFromStorage, saveToStorage } from '../utils/localStorage'
import apiClient from '../services/apiClient'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = getFromStorage('user_data')
    return savedUser || null
  })

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!getFromStorage('auth_token')
  })

  const [isPremium, setIsPremium] = useState(() =>
    getFromStorage(STORAGE_KEYS.IS_PREMIUM) || false
  )
  const [downloadCount, setDownloadCount] = useState(() =>
    getFromStorage(STORAGE_KEYS.DOWNLOADS) || 0
  )

  // Persist premium status
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.IS_PREMIUM, isPremium)
  }, [isPremium])

  // Persist download count
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.DOWNLOADS, downloadCount)
  }, [downloadCount])

  // Calculate remaining downloads
  const downloadsRemaining = isPremium 
    ? Infinity 
    : Math.max(0, FREE_TIER.MAX_DOWNLOADS - downloadCount)

  // Check if can download
  const canDownload = isPremium || downloadCount < FREE_TIER.MAX_DOWNLOADS

  // Record a download
  const recordDownload = () => {
    if (!isPremium) {
      setDownloadCount(prev => prev + 1)
    }
  }

  // Upgrade to premium
  const upgradeToPremium = () => {
    setIsPremium(true)
  }

  // Check access to premium features
  const checkAccess = (feature) => {
    const premiumFeatures = ['unlimited_downloads', 'no_watermark', 'format_convert', 'full_fix']
    if (premiumFeatures.includes(feature)) {
      return isPremium
    }
    return true
  }

  // Authentication methods
  const login = (userData, token) => {
    setUser(userData)
    setIsAuthenticated(true)
    setIsPremium(userData.isPremium || false)
    saveToStorage('user_data', userData)
    saveToStorage('auth_token', token)
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setIsPremium(false)
    localStorage.removeItem('user_data')
    localStorage.removeItem('auth_token')

    // Keep download count for guest users
  }

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = getFromStorage('auth_token')
      if (token && !user) {
        try {
          const response = await apiClient.get('/auth/me')
          if (response.data.user) {
            setUser(response.data.user)
            setIsPremium(response.data.user.isPremium || false)
          }
        } catch (error) {
          console.error('Auth check failed:', error)
          logout()
        }
      }
    }

    checkAuth()
  }, [user])

  // Legacy method for incrementing downloads (for backward compatibility)
  const incrementDownload = () => {
    recordDownload()
  }

  // Should show watermark
  const showWatermark = !isPremium

  const value = {
    // Authentication state
    user,
    isAuthenticated,
    login,
    logout,

    // Premium & download management
    isPremium,
    downloadCount,
    downloadsRemaining,
    canDownload,
    recordDownload,
    incrementDownload,
    upgradeToPremium,
    checkAccess,
    showWatermark
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}

export default UserContext
