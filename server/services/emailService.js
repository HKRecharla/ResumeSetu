import nodemailer from 'nodemailer'
import { v4 as uuidv4 } from 'uuid'
import database from './database.js'

class EmailService {
  constructor() {
    this.transporter = null
    this.isInitialized = false
    this.baseURL = process.env.BASE_URL || 'http://localhost:3000'
  }

  async initialize() {
    if (this.isInitialized) return

    try {
      // Configure transporter based on environment
      if (process.env.NODE_ENV === 'production') {
        // Production email configuration (e.g., SendGrid, AWS SES)
        this.transporter = nodemailer.createTransporter({
          service: 'gmail', // or your preferred service
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
          }
        })
      } else {
        // Development configuration (Ethereal Email for testing)
        const testAccount = await nodemailer.createTestAccount()
        this.transporter = nodemailer.createTransporter({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass
          }
        })
        console.log('📧 Email service using Ethereal (test mode)')
        console.log('📧 Preview emails at: https://ethereal.email/')
      }

      // Verify transporter
      await this.transporter.verify()
      this.isInitialized = true
      console.log('✅ Email service initialized successfully')
    } catch (error) {
      console.error('❌ Email service initialization failed:', error)
      // Don't throw error - continue without email functionality
      this.transporter = null
    }
  }

  async sendEmail(options) {
    if (!this.transporter) {
      console.warn('⚠️ Email service not available')
      return { success: false, error: 'Email service not configured' }
    }

    try {
      const mailOptions = {
        from: process.env.EMAIL_FROM || 'ResumeSetu <noreply@resumesetu.com>',
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text
      }

      const info = await this.transporter.sendMail(mailOptions)

      // Log email in database
      if (options.logId) {
        await database.updateEmailStatus(options.logId, 'sent')
      }

      console.log(`📧 Email sent to ${options.to}: ${info.messageId}`)

      // In development, log preview URL
      if (process.env.NODE_ENV !== 'production') {
        console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info))
      }

      return {
        success: true,
        messageId: info.messageId,
        previewUrl: nodemailer.getTestMessageUrl(info)
      }
    } catch (error) {
      console.error('❌ Email sending failed:', error)

      // Log email failure in database
      if (options.logId) {
        await database.updateEmailStatus(options.logId, 'failed', error.message)
      }

      return {
        success: false,
        error: error.message
      }
    }
  }

  async sendVerificationEmail(user, verificationToken) {
    const verificationLink = `${this.baseURL}/verify-email?token=${verificationToken}&email=${encodeURIComponent(user.email)}`

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Verify Your Email - ResumeSetu</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to ResumeSetu! 🎉</h1>
          </div>

          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Verify Your Email Address</h2>

              <p>Hi ${user.name || 'there'},</p>

              <p>Thank you for joining ResumeSetu! To complete your registration and start creating professional resumes, please verify your email address.</p>

              <div style="text-align: center; margin: 30px 0;">
                  <a href="${verificationLink}"
                     style="background: #667eea; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                      Verify Email Address
                  </a>
              </div>

              <p>Or copy and paste this link in your browser:</p>
              <p style="word-break: break-all; background: #e9ecef; padding: 10px; border-radius: 5px; font-family: monospace; font-size: 14px;">
                  ${verificationLink}
              </p>

              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                  <h3 style="color: #667eea; margin-bottom: 15px;">🚀 What's Next?</h3>
                  <ul style="padding-left: 20px;">
                      <li>Create professional resumes with our AI-powered builder</li>
                      <li>Choose from multiple templates and styles</li>
                      <li>Get ATS optimization recommendations</li>
                      <li>Download unlimited resumes with premium</li>
                  </ul>
              </div>

              <hr style="border: 0; border-top: 1px solid #dee2e6; margin: 30px 0;">

              <p style="font-size: 14px; color: #6c757d;">
                  <strong>Security Note:</strong> This verification link expires in 24 hours for security reasons.
              </p>

              <p style="font-size: 14px; color: #6c757d;">
                  If you didn't create this account, you can safely ignore this email.
              </p>

              <div style="text-align: center; margin-top: 30px; color: #6c757d; font-size: 14px;">
                  <p>Best regards,<br>The ResumeSetu Team</p>
                  <p>
                      <a href="${this.baseURL}" style="color: #667eea; text-decoration: none;">Visit ResumeSetu</a> |
                      <a href="${this.baseURL}/help" style="color: #667eea; text-decoration: none;">Help & Support</a>
                  </p>
              </div>
          </div>
      </body>
      </html>
    `

    const text = `
      Welcome to ResumeSetu!

      Please verify your email address by clicking the link below:
      ${verificationLink}

      This link expires in 24 hours for security reasons.

      If you didn't create this account, you can safely ignore this email.

      Best regards,
      The ResumeSetu Team
    `

    // Log email attempt
    const logId = uuidv4()
    await database.logEmail({
      id: logId,
      userId: user.id,
      emailType: 'verification',
      recipientEmail: user.email,
      subject: 'Verify your email address - ResumeSetu'
    })

    return this.sendEmail({
      to: user.email,
      subject: 'Verify your email address - ResumeSetu',
      html,
      text,
      logId
    })
  }

  async sendPasswordResetEmail(user, resetToken) {
    const resetLink = `${this.baseURL}/reset-password?token=${resetToken}&email=${encodeURIComponent(user.email)}`

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Reset Your Password - ResumeSetu</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 28px;">Password Reset 🔑</h1>
          </div>

          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Reset Your Password</h2>

              <p>Hi ${user.name || 'there'},</p>

              <p>We received a request to reset your password for your ResumeSetu account. If you made this request, click the button below to reset your password.</p>

              <div style="text-align: center; margin: 30px 0;">
                  <a href="${resetLink}"
                     style="background: #dc3545; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                      Reset Password
                  </a>
              </div>

              <p>Or copy and paste this link in your browser:</p>
              <p style="word-break: break-all; background: #e9ecef; padding: 10px; border-radius: 5px; font-family: monospace; font-size: 14px;">
                  ${resetLink}
              </p>

              <hr style="border: 0; border-top: 1px solid #dee2e6; margin: 30px 0;">

              <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0;">
                  <p style="margin: 0; color: #856404;">
                      <strong>Security Notice:</strong> This link expires in 1 hour for security reasons. If you didn't request this password reset, please ignore this email - your password will remain unchanged.
                  </p>
              </div>

              <div style="text-align: center; margin-top: 30px; color: #6c757d; font-size: 14px;">
                  <p>Best regards,<br>The ResumeSetu Team</p>
                  <p>
                      <a href="${this.baseURL}" style="color: #667eea; text-decoration: none;">Visit ResumeSetu</a> |
                      <a href="${this.baseURL}/help" style="color: #667eea; text-decoration: none;">Help & Support</a>
                  </p>
              </div>
          </div>
      </body>
      </html>
    `

    const text = `
      Password Reset - ResumeSetu

      We received a request to reset your password. If you made this request, click the link below:
      ${resetLink}

      This link expires in 1 hour for security reasons.

      If you didn't request this password reset, please ignore this email.

      Best regards,
      The ResumeSetu Team
    `

    // Log email attempt
    const logId = uuidv4()
    await database.logEmail({
      id: logId,
      userId: user.id,
      emailType: 'password_reset',
      recipientEmail: user.email,
      subject: 'Reset your password - ResumeSetu'
    })

    return this.sendEmail({
      to: user.email,
      subject: 'Reset your password - ResumeSetu',
      html,
      text,
      logId
    })
  }

  async sendPaymentConfirmationEmail(user, paymentDetails) {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Payment Confirmed - ResumeSetu Premium</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to Premium! 🎉</h1>
          </div>

          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Payment Successfully Processed</h2>

              <p>Hi ${user.name || 'there'},</p>

              <p>Congratulations! Your payment has been successfully processed and your ResumeSetu Premium account is now active.</p>

              <div style="background: #d4edda; border: 1px solid #c3e6cb; padding: 20px; border-radius: 5px; margin: 20px 0;">
                  <h3 style="color: #155724; margin-top: 0;">Payment Details</h3>
                  <table style="width: 100%; border-collapse: collapse;">
                      <tr style="border-bottom: 1px solid #c3e6cb;">
                          <td style="padding: 8px 0; font-weight: bold;">Plan:</td>
                          <td style="padding: 8px 0;">${paymentDetails.planType || 'ResumeSetu Premium'}</td>
                      </tr>
                      <tr style="border-bottom: 1px solid #c3e6cb;">
                          <td style="padding: 8px 0; font-weight: bold;">Amount:</td>
                          <td style="padding: 8px 0;">₹${(paymentDetails.amount / 100).toFixed(0)}</td>
                      </tr>
                      <tr style="border-bottom: 1px solid #c3e6cb;">
                          <td style="padding: 8px 0; font-weight: bold;">Payment ID:</td>
                          <td style="padding: 8px 0; font-family: monospace;">${paymentDetails.paymentId}</td>
                      </tr>
                      <tr>
                          <td style="padding: 8px 0; font-weight: bold;">Date:</td>
                          <td style="padding: 8px 0;">${new Date().toLocaleDateString('en-IN')}</td>
                      </tr>
                  </table>
              </div>

              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                  <h3 style="color: #28a745; margin-bottom: 15px;">🚀 Your Premium Benefits</h3>
                  <ul style="padding-left: 20px;">
                      <li>✅ Unlimited resume downloads</li>
                      <li>✅ No watermark on PDFs</li>
                      <li>✅ Complete resume analysis & ATS scoring</li>
                      <li>✅ All suggestion types revealed</li>
                      <li>✅ Format conversion (Word ↔ PDF)</li>
                      <li>✅ Access to premium templates</li>
                      <li>✅ Priority customer support</li>
                      <li>✅ Future feature updates included</li>
                  </ul>
              </div>

              <div style="text-align: center; margin: 30px 0;">
                  <a href="${this.baseURL}/dashboard"
                     style="background: #28a745; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                      Access Your Dashboard
                  </a>
              </div>

              <hr style="border: 0; border-top: 1px solid #dee2e6; margin: 30px 0;">

              <p style="font-size: 14px; color: #6c757d;">
                  <strong>Need Help?</strong> Contact our support team at support@resumesetu.com or visit our help center.
              </p>

              <div style="text-align: center; margin-top: 30px; color: #6c757d; font-size: 14px;">
                  <p>Thank you for choosing ResumeSetu!<br>The ResumeSetu Team</p>
                  <p>
                      <a href="${this.baseURL}" style="color: #28a745; text-decoration: none;">Visit ResumeSetu</a> |
                      <a href="${this.baseURL}/help" style="color: #28a745; text-decoration: none;">Help & Support</a>
                  </p>
              </div>
          </div>
      </body>
      </html>
    `

    const text = `
      Payment Confirmed - ResumeSetu Premium

      Congratulations! Your payment has been successfully processed.

      Payment Details:
      - Plan: ${paymentDetails.planType || 'ResumeSetu Premium'}
      - Amount: ₹${(paymentDetails.amount / 100).toFixed(0)}
      - Payment ID: ${paymentDetails.paymentId}
      - Date: ${new Date().toLocaleDateString('en-IN')}

      Your Premium Benefits:
      - Unlimited resume downloads
      - No watermark on PDFs
      - Complete resume analysis & ATS scoring
      - All suggestion types revealed
      - Format conversion (Word ↔ PDF)
      - Access to premium templates
      - Priority customer support
      - Future feature updates included

      Access your dashboard: ${this.baseURL}/dashboard

      Thank you for choosing ResumeSetu!
      The ResumeSetu Team
    `

    // Log email attempt
    const logId = uuidv4()
    await database.logEmail({
      id: logId,
      userId: user.id,
      emailType: 'payment_confirmation',
      recipientEmail: user.email,
      subject: 'Payment confirmed - Welcome to ResumeSetu Premium!'
    })

    return this.sendEmail({
      to: user.email,
      subject: 'Payment confirmed - Welcome to ResumeSetu Premium!',
      html,
      text,
      logId
    })
  }

  async sendWelcomeEmail(user) {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to ResumeSetu!</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to ResumeSetu! 🎉</h1>
          </div>

          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">You're All Set!</h2>

              <p>Hi ${user.name || 'there'},</p>

              <p>Welcome to ResumeSetu! Your email has been verified and your account is ready to use.</p>

              <div style="text-align: center; margin: 30px 0;">
                  <a href="${this.baseURL}/build"
                     style="background: #667eea; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                      Create Your First Resume
                  </a>
              </div>

              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                  <h3 style="color: #667eea; margin-bottom: 15px;">🚀 Getting Started</h3>
                  <ol style="padding-left: 20px;">
                      <li>Choose your experience level (Fresher or Experienced)</li>
                      <li>Fill in your personal details and skills</li>
                      <li>Add your education and work experience</li>
                      <li>Preview and download your professional resume</li>
                  </ol>
              </div>

              <div style="text-align: center; margin-top: 30px; color: #6c757d; font-size: 14px;">
                  <p>Happy resume building!<br>The ResumeSetu Team</p>
                  <p>
                      <a href="${this.baseURL}" style="color: #667eea; text-decoration: none;">Visit ResumeSetu</a> |
                      <a href="${this.baseURL}/help" style="color: #667eea; text-decoration: none;">Help & Support</a>
                  </p>
              </div>
          </div>
      </body>
      </html>
    `

    return this.sendEmail({
      to: user.email,
      subject: 'Welcome to ResumeSetu - Your account is ready!',
      html
    })
  }
}

// Create singleton instance
const emailService = new EmailService()

export default emailService