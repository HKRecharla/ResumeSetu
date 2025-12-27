import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'
import database from '../services/database.js'
import emailService from '../services/emailService.js'

const router = express.Router()

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000'

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' })
}

// Generate session token
const generateSessionToken = () => {
  return jwt.sign({ type: 'session' }, JWT_SECRET, { expiresIn: '30d' })
}

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '')

  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' })
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.userId = decoded.userId
    next()
  } catch (error) {
    res.status(400).json({ error: 'Invalid token.' })
  }
}

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body

    // Validation
    if (!email || !password || !name) {
      return res.status(400).json({
        error: 'Email, password, and name are required'
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        error: 'Password must be at least 6 characters long'
      })
    }

    // Check if user already exists
    const existingUser = await database.findUserByEmail(email)
    if (existingUser) {
      return res.status(400).json({
        error: 'User with this email already exists'
      })
    }

    // Hash password
    const saltRounds = 12
    const passwordHash = await bcrypt.hash(password, saltRounds)

    // Generate verification token
    const verificationToken = uuidv4()

    // Create user
    const userId = uuidv4()
    await database.createUser({
      id: userId,
      email: email.toLowerCase(),
      passwordHash,
      name,
      verificationToken
    })

    // Send verification email
    try {
      const emailId = uuidv4()
      await database.logEmail({
        id: emailId,
        userId,
        emailType: 'verification',
        recipientEmail: email,
        subject: 'Verify your ResumeSetu account'
      })

      const verificationUrl = `${FRONTEND_URL}/verify-email?token=${verificationToken}&email=${encodeURIComponent(email)}`

      await emailService.sendVerificationEmail(email, name, verificationUrl)
      await database.updateEmailStatus(emailId, 'sent')
    } catch (emailError) {
      console.error('Failed to send verification email:', emailError)
      // Don't fail registration if email fails
    }

    res.status(201).json({
      message: 'User registered successfully. Please check your email to verify your account.',
      userId
    })

  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required'
      })
    }

    // Find user
    const user = await database.findUserByEmail(email.toLowerCase())
    if (!user) {
      return res.status(401).json({
        error: 'Invalid email or password'
      })
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password_hash)
    if (!isValidPassword) {
      return res.status(401).json({
        error: 'Invalid email or password'
      })
    }

    // Generate tokens
    const token = generateToken(user.id)
    const sessionToken = generateSessionToken()

    // Create session
    const sessionId = uuidv4()
    const expiresAt = Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60) // 30 days

    await database.createSession({
      id: sessionId,
      userId: user.id,
      sessionToken,
      expiresAt,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent') || 'Unknown'
    })

    // Get premium status
    const premiumStatus = await database.getUserPremiumStatus(user.id)

    res.json({
      message: 'Login successful',
      token,
      sessionToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        isVerified: user.is_verified === 1,
        isPremium: premiumStatus && premiumStatus.is_active === 1
      }
    })

  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Verify email
router.post('/verify-email', async (req, res) => {
  try {
    const { email, token } = req.body

    if (!email || !token) {
      return res.status(400).json({
        error: 'Email and token are required'
      })
    }

    // Verify user
    const success = await database.verifyUser(email.toLowerCase(), token)

    if (success) {
      // Send welcome email
      try {
        const user = await database.findUserByEmail(email.toLowerCase())
        if (user) {
          const emailId = uuidv4()
          await database.logEmail({
            id: emailId,
            userId: user.id,
            emailType: 'welcome',
            recipientEmail: email,
            subject: 'Welcome to ResumeSetu!'
          })

          await emailService.sendWelcomeEmail(email, user.name)
          await database.updateEmailStatus(emailId, 'sent')
        }
      } catch (emailError) {
        console.error('Failed to send welcome email:', emailError)
      }

      res.json({ message: 'Email verified successfully' })
    } else {
      res.status(400).json({ error: 'Invalid or expired verification token' })
    }

  } catch (error) {
    console.error('Email verification error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Forgot password
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({ error: 'Email is required' })
    }

    const user = await database.findUserByEmail(email.toLowerCase())
    if (!user) {
      // Don't reveal if user exists or not
      return res.json({
        message: 'If an account with this email exists, you will receive a password reset link.'
      })
    }

    // Generate reset token
    const resetToken = uuidv4()
    const expires = Math.floor(Date.now() / 1000) + (60 * 60) // 1 hour

    await database.setResetToken(email.toLowerCase(), resetToken, expires)

    // Send reset email
    try {
      const emailId = uuidv4()
      await database.logEmail({
        id: emailId,
        userId: user.id,
        emailType: 'password_reset',
        recipientEmail: email,
        subject: 'Reset your ResumeSetu password'
      })

      const resetUrl = `${FRONTEND_URL}/reset-password?token=${resetToken}&email=${encodeURIComponent(email)}`

      await emailService.sendPasswordResetEmail(email, user.name, resetUrl)
      await database.updateEmailStatus(emailId, 'sent')
    } catch (emailError) {
      console.error('Failed to send reset email:', emailError)
    }

    res.json({
      message: 'If an account with this email exists, you will receive a password reset link.'
    })

  } catch (error) {
    console.error('Forgot password error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Reset password
router.post('/reset-password', async (req, res) => {
  try {
    const { email, token, newPassword } = req.body

    if (!email || !token || !newPassword) {
      return res.status(400).json({
        error: 'Email, token, and new password are required'
      })
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        error: 'Password must be at least 6 characters long'
      })
    }

    // Find user by reset token
    const user = await database.findUserByResetToken(token)
    if (!user || user.email.toLowerCase() !== email.toLowerCase()) {
      return res.status(400).json({ error: 'Invalid or expired reset token' })
    }

    // Hash new password
    const saltRounds = 12
    const passwordHash = await bcrypt.hash(newPassword, saltRounds)

    // Update password and clear reset token
    await database.updateUserPassword(email.toLowerCase(), passwordHash)
    await database.clearResetToken(email.toLowerCase())

    // Deactivate all user sessions
    await database.deactivateAllUserSessions(user.id)

    res.json({ message: 'Password reset successful' })

  } catch (error) {
    console.error('Reset password error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get current user
router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await database.findUserById(req.userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    // Get premium status
    const premiumStatus = await database.getUserPremiumStatus(user.id)

    // Get download count
    const downloadCount = await database.getUserDownloadCount(user.id)

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        isVerified: user.is_verified === 1,
        isPremium: premiumStatus && premiumStatus.is_active === 1,
        downloadCount,
        joinedAt: user.created_at
      }
    })

  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Logout user
router.post('/logout', async (req, res) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '')

    if (token) {
      try {
        const decoded = jwt.verify(token, JWT_SECRET)
        if (decoded.userId) {
          // Deactivate all user sessions
          await database.deactivateAllUserSessions(decoded.userId)
        }
      } catch (error) {
        // Invalid token, but still return success
      }
    }

    res.json({ message: 'Logged out successfully' })

  } catch (error) {
    console.error('Logout error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Check session validity
router.post('/verify-session', async (req, res) => {
  try {
    const { sessionToken } = req.body

    if (!sessionToken) {
      return res.status(400).json({ error: 'Session token required' })
    }

    const session = await database.findSessionByToken(sessionToken)
    if (!session) {
      return res.status(401).json({ error: 'Invalid session' })
    }

    // Get premium status
    const premiumStatus = await database.getUserPremiumStatus(session.user_id)

    res.json({
      valid: true,
      user: {
        id: session.user_id,
        email: session.email,
        name: session.name,
        isVerified: session.is_verified === 1,
        isPremium: premiumStatus && premiumStatus.is_active === 1
      }
    })

  } catch (error) {
    console.error('Session verification error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router