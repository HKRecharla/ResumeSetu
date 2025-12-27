import sqlite3 from 'sqlite3'
import { promisify } from 'util'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

class Database {
  constructor() {
    this.db = null
    this.isInitialized = false
  }

  async initialize() {
    if (this.isInitialized) return

    try {
      // Create database directory if it doesn't exist
      const dbDir = path.join(__dirname, '..', 'data')
      if (!fs.existsSync(dbDir)) {
        fs.mkdirSync(dbDir, { recursive: true })
      }

      // Initialize SQLite database
      const dbPath = path.join(dbDir, 'resumesetu.db')
      this.db = new sqlite3.Database(dbPath)

      // Promisify database methods
      this.db.runAsync = promisify(this.db.run.bind(this.db))
      this.db.getAsync = promisify(this.db.get.bind(this.db))
      this.db.allAsync = promisify(this.db.all.bind(this.db))

      // Enable foreign keys
      await this.db.runAsync('PRAGMA foreign_keys = ON')

      // Run schema if database is new
      await this.runSchema()

      this.isInitialized = true
      console.log('✅ Database initialized successfully')
    } catch (error) {
      console.error('❌ Database initialization failed:', error)
      throw error
    }
  }

  async runSchema() {
    try {
      // Read and execute schema
      const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql')
      const schema = fs.readFileSync(schemaPath, 'utf8')

      // Split schema into individual statements and execute
      const statements = schema
        .split(';')
        .map(stmt => stmt.trim())
        .filter(stmt => stmt.length > 0)

      for (const statement of statements) {
        try {
          await this.db.runAsync(statement)
        } catch (error) {
          // Ignore "table already exists" errors
          if (!error.message.includes('already exists')) {
            console.warn('Schema execution warning:', error.message)
          }
        }
      }

      console.log('📋 Database schema executed successfully')
    } catch (error) {
      console.error('❌ Schema execution failed:', error)
      throw error
    }
  }

  // User operations
  async createUser({ id, email, passwordHash, name, verificationToken }) {
    const sql = `
      INSERT INTO users (id, email, password_hash, name, verification_token)
      VALUES (?, ?, ?, ?, ?)
    `
    return this.db.runAsync(sql, [id, email, passwordHash, name, verificationToken])
  }

  async findUserByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = ?'
    return this.db.getAsync(sql, [email])
  }

  async findUserById(id) {
    const sql = 'SELECT * FROM users WHERE id = ?'
    return this.db.getAsync(sql, [id])
  }

  async verifyUser(email, token) {
    const sql = `
      UPDATE users
      SET is_verified = 1, verification_token = NULL
      WHERE email = ? AND verification_token = ?
    `
    const result = await this.db.runAsync(sql, [email, token])
    return result.changes > 0
  }

  async updateUserPassword(email, passwordHash) {
    const sql = 'UPDATE users SET password_hash = ? WHERE email = ?'
    const result = await this.db.runAsync(sql, [passwordHash, email])
    return result.changes > 0
  }

  async setResetToken(email, token, expires) {
    const sql = `
      UPDATE users
      SET reset_password_token = ?, reset_password_expires = ?
      WHERE email = ?
    `
    const result = await this.db.runAsync(sql, [token, expires, email])
    return result.changes > 0
  }

  async findUserByResetToken(token) {
    const sql = `
      SELECT * FROM users
      WHERE reset_password_token = ? AND reset_password_expires > ?
    `
    const now = Math.floor(Date.now() / 1000)
    return this.db.getAsync(sql, [token, now])
  }

  async clearResetToken(email) {
    const sql = `
      UPDATE users
      SET reset_password_token = NULL, reset_password_expires = NULL
      WHERE email = ?
    `
    return this.db.runAsync(sql, [email])
  }

  // Premium operations
  async createPremiumSubscription({ id, userId, planType, orderId, paymentId, amount, currency }) {
    const sql = `
      INSERT INTO user_premium (id, user_id, plan_type, order_id, payment_id, amount, currency)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `
    return this.db.runAsync(sql, [id, userId, planType, orderId, paymentId, amount, currency])
  }

  async getUserPremiumStatus(userId) {
    const sql = `
      SELECT * FROM user_premium
      WHERE user_id = ? AND is_active = 1
      ORDER BY created_at DESC
      LIMIT 1
    `
    return this.db.getAsync(sql, [userId])
  }

  async deactivatePremium(userId) {
    const sql = 'UPDATE user_premium SET is_active = 0 WHERE user_id = ?'
    return this.db.runAsync(sql, [userId])
  }

  // Download tracking
  async recordDownload({ id, userId, downloadType, resumeName, templateUsed, fileSize }) {
    const sql = `
      INSERT INTO user_downloads (id, user_id, download_type, resume_name, template_used, file_size)
      VALUES (?, ?, ?, ?, ?, ?)
    `
    return this.db.runAsync(sql, [id, userId, downloadType, resumeName, templateUsed, fileSize])
  }

  async getUserDownloadCount(userId, timeframe = null) {
    let sql = 'SELECT COUNT(*) as count FROM user_downloads WHERE user_id = ?'
    let params = [userId]

    if (timeframe) {
      const now = Math.floor(Date.now() / 1000)
      sql += ' AND downloaded_at > ?'
      params.push(now - timeframe)
    }

    const result = await this.db.getAsync(sql, params)
    return result.count
  }

  async getUserDownloads(userId, limit = 10, offset = 0) {
    const sql = `
      SELECT * FROM user_downloads
      WHERE user_id = ?
      ORDER BY downloaded_at DESC
      LIMIT ? OFFSET ?
    `
    return this.db.allAsync(sql, [userId, limit, offset])
  }

  // Payment tracking
  async createPaymentTransaction({ id, userId, orderId, amount, currency, planType }) {
    const sql = `
      INSERT INTO payment_transactions (id, user_id, order_id, amount, currency, plan_type)
      VALUES (?, ?, ?, ?, ?, ?)
    `
    return this.db.runAsync(sql, [id, userId, orderId, amount, currency, planType])
  }

  async updatePaymentTransaction(orderId, updates) {
    const setClause = Object.keys(updates).map(key => `${key} = ?`).join(', ')
    const sql = `UPDATE payment_transactions SET ${setClause} WHERE order_id = ?`
    const values = [...Object.values(updates), orderId]
    return this.db.runAsync(sql, values)
  }

  async getPaymentTransaction(orderId) {
    const sql = 'SELECT * FROM payment_transactions WHERE order_id = ?'
    return this.db.getAsync(sql, [orderId])
  }

  async getUserPaymentHistory(userId, limit = 10, offset = 0) {
    const sql = `
      SELECT * FROM payment_transactions
      WHERE user_id = ?
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `
    return this.db.allAsync(sql, [userId, limit, offset])
  }

  // Session management
  async createSession({ id, userId, sessionToken, expiresAt, ipAddress, userAgent }) {
    const sql = `
      INSERT INTO user_sessions (id, user_id, session_token, expires_at, ip_address, user_agent)
      VALUES (?, ?, ?, ?, ?, ?)
    `
    return this.db.runAsync(sql, [id, userId, sessionToken, expiresAt, ipAddress, userAgent])
  }

  async findSessionByToken(token) {
    const sql = `
      SELECT s.*, u.email, u.name, u.is_verified
      FROM user_sessions s
      JOIN users u ON s.user_id = u.id
      WHERE s.session_token = ? AND s.is_active = 1 AND s.expires_at > ?
    `
    const now = Math.floor(Date.now() / 1000)
    return this.db.getAsync(sql, [token, now])
  }

  async deactivateSession(token) {
    const sql = 'UPDATE user_sessions SET is_active = 0 WHERE session_token = ?'
    return this.db.runAsync(sql, [token])
  }

  async deactivateAllUserSessions(userId) {
    const sql = 'UPDATE user_sessions SET is_active = 0 WHERE user_id = ?'
    return this.db.runAsync(sql, [userId])
  }

  async cleanupExpiredSessions() {
    const sql = 'DELETE FROM user_sessions WHERE expires_at < ?'
    const now = Math.floor(Date.now() / 1000)
    return this.db.runAsync(sql, [now])
  }

  // Email logging
  async logEmail({ id, userId, emailType, recipientEmail, subject, status = 'pending' }) {
    const sql = `
      INSERT INTO email_logs (id, user_id, email_type, recipient_email, subject, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `
    return this.db.runAsync(sql, [id, userId, emailType, recipientEmail, subject, status])
  }

  async updateEmailStatus(id, status, errorMessage = null) {
    const sql = `
      UPDATE email_logs
      SET status = ?, error_message = ?,
          ${status === 'sent' ? 'sent_at = strftime(\'%s\', \'now\')' : ''}
          ${status === 'delivered' ? 'delivered_at = strftime(\'%s\', \'now\')' : ''}
      WHERE id = ?
    `
    return this.db.runAsync(sql, [status, errorMessage, id])
  }

  // Admin/Analytics
  async getUserStats() {
    const sql = `
      SELECT
        COUNT(*) as total_users,
        COUNT(CASE WHEN is_verified = 1 THEN 1 END) as verified_users,
        COUNT(CASE WHEN created_at > strftime('%s', 'now', '-1 day') THEN 1 END) as new_users_today
      FROM users
    `
    return this.db.getAsync(sql)
  }

  async getPremiumStats() {
    const sql = `
      SELECT
        COUNT(*) as total_premium,
        COUNT(CASE WHEN is_active = 1 THEN 1 END) as active_premium,
        SUM(CASE WHEN is_active = 1 THEN amount END) as total_revenue
      FROM user_premium
    `
    return this.db.getAsync(sql)
  }

  async getDownloadStats() {
    const sql = `
      SELECT
        COUNT(*) as total_downloads,
        COUNT(CASE WHEN downloaded_at > strftime('%s', 'now', '-1 day') THEN 1 END) as downloads_today,
        download_type,
        COUNT(*) as type_count
      FROM user_downloads
      GROUP BY download_type
    `
    return this.db.allAsync(sql)
  }

  // Cleanup and maintenance
  async cleanup() {
    await this.cleanupExpiredSessions()
    // Add other cleanup tasks as needed
  }

  async close() {
    if (this.db) {
      await new Promise((resolve, reject) => {
        this.db.close((err) => {
          if (err) reject(err)
          else resolve()
        })
      })
      this.db = null
      this.isInitialized = false
    }
  }
}

// Create singleton instance
const database = new Database()

export default database