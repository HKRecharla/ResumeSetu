-- ResumeSetu Database Schema

-- Users table - Main user accounts
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT,
    is_verified INTEGER DEFAULT 0,
    verification_token TEXT,
    reset_password_token TEXT,
    reset_password_expires INTEGER,
    created_at INTEGER DEFAULT (strftime('%s', 'now')),
    updated_at INTEGER DEFAULT (strftime('%s', 'now'))
);

-- User premium status and payment tracking
CREATE TABLE user_premium (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    plan_type TEXT DEFAULT 'premium',
    is_active INTEGER DEFAULT 1,
    purchase_date INTEGER DEFAULT (strftime('%s', 'now')),
    expires_at INTEGER, -- NULL for lifetime plans
    payment_id TEXT,
    order_id TEXT,
    amount INTEGER, -- Amount in paise
    currency TEXT DEFAULT 'INR',
    created_at INTEGER DEFAULT (strftime('%s', 'now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Download tracking for users
CREATE TABLE user_downloads (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    download_type TEXT NOT NULL, -- 'pdf', 'docx'
    resume_name TEXT,
    template_used TEXT,
    downloaded_at INTEGER DEFAULT (strftime('%s', 'now')),
    file_size INTEGER,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Email verification and communication logs
CREATE TABLE email_logs (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    email_type TEXT NOT NULL, -- 'verification', 'password_reset', 'payment_confirmation'
    recipient_email TEXT NOT NULL,
    subject TEXT,
    status TEXT DEFAULT 'pending', -- 'pending', 'sent', 'delivered', 'failed'
    sent_at INTEGER,
    delivered_at INTEGER,
    error_message TEXT,
    created_at INTEGER DEFAULT (strftime('%s', 'now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- User sessions for authentication
CREATE TABLE user_sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    session_token TEXT UNIQUE NOT NULL,
    expires_at INTEGER NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    is_active INTEGER DEFAULT 1,
    created_at INTEGER DEFAULT (strftime('%s', 'now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Payment transactions log
CREATE TABLE payment_transactions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    order_id TEXT UNIQUE NOT NULL,
    payment_id TEXT,
    signature TEXT,
    status TEXT DEFAULT 'created', -- 'created', 'attempted', 'paid', 'failed', 'refunded'
    amount INTEGER NOT NULL,
    currency TEXT DEFAULT 'INR',
    plan_type TEXT,
    gateway TEXT DEFAULT 'razorpay',
    gateway_response TEXT, -- JSON response from gateway
    verified_at INTEGER,
    created_at INTEGER DEFAULT (strftime('%s', 'now')),
    updated_at INTEGER DEFAULT (strftime('%s', 'now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_verification_token ON users(verification_token);
CREATE INDEX idx_users_reset_token ON users(reset_password_token);

CREATE INDEX idx_user_premium_user_id ON user_premium(user_id);
CREATE INDEX idx_user_premium_active ON user_premium(user_id, is_active);

CREATE INDEX idx_user_downloads_user_id ON user_downloads(user_id);
CREATE INDEX idx_user_downloads_date ON user_downloads(downloaded_at);

CREATE INDEX idx_email_logs_user_id ON email_logs(user_id);
CREATE INDEX idx_email_logs_type ON email_logs(email_type);

CREATE INDEX idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX idx_user_sessions_token ON user_sessions(session_token);
CREATE INDEX idx_user_sessions_active ON user_sessions(user_id, is_active);

CREATE INDEX idx_payment_transactions_user_id ON payment_transactions(user_id);
CREATE INDEX idx_payment_transactions_order_id ON payment_transactions(order_id);
CREATE INDEX idx_payment_transactions_status ON payment_transactions(status);

-- Triggers to update timestamps
CREATE TRIGGER update_users_timestamp
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    UPDATE users SET updated_at = strftime('%s', 'now') WHERE id = NEW.id;
END;

CREATE TRIGGER update_payment_transactions_timestamp
AFTER UPDATE ON payment_transactions
FOR EACH ROW
BEGIN
    UPDATE payment_transactions SET updated_at = strftime('%s', 'now') WHERE id = NEW.id;
END;