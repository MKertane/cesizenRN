const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const { v4: uuidv4 } = require('uuid');

const db = require('../database');
const config = require('../config');
const {
  registerValidation, loginValidation, forgotValidation, resetValidation, handleValidationErrors
} = require('../validation');

const router = express.Router();

// Utils
function sign(user) {
  return jwt.sign({ id: user.id, email: user.email }, config.JWT_SECRET, { expiresIn: config.JWT_EXPIRES_IN });
}

function findUserByEmail(email) {
  const sql = 'SELECT * FROM users WHERE email = ?';
  return new Promise((resolve, reject) => {
    db.get().get(sql, [email], (err, row) => err ? reject(err) : resolve(row));
  });
}

function findUserById(id) {
  const sql = 'SELECT * FROM users WHERE id = ?';
  return new Promise((resolve, reject) => {
    db.get().get(sql, [id], (err, row) => err ? reject(err) : resolve(row));
  });
}

function createUser(email, passwordHash) {
  const sql = 'INSERT INTO users (email, password_hash, created_at) VALUES (?, ?, ?)';
  return new Promise((resolve, reject) => {
    db.get().run(sql, [email, passwordHash, new Date().toISOString()], function(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, email });
    });
  });
}

function saveResetToken(userId, token, expiresAt) {
  const sql = 'INSERT INTO password_resets (user_id, token, expires_at, created_at) VALUES (?, ?, ?, ?)';
  return new Promise((resolve, reject) => {
    db.get().run(sql, [userId, token, expiresAt, new Date().toISOString()], function(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, token, expiresAt });
    });
  });
}

function getResetByToken(token) {
  const sql = 'SELECT * FROM password_resets WHERE token = ?';
  return new Promise((resolve, reject) => {
    db.get().get(sql, [token], (err, row) => err ? reject(err) : resolve(row));
  });
}

function deleteResetToken(id) {
  const sql = 'DELETE FROM password_resets WHERE id = ?';
  return new Promise((resolve, reject) => {
    db.get().run(sql, [id], function(err) { err ? reject(err) : resolve(); });
  });
}

function updateUserPassword(id, passwordHash) {
  const sql = 'UPDATE users SET password_hash = ? WHERE id = ?';
  return new Promise((resolve, reject) => {
    db.get().run(sql, [passwordHash, id], function(err) { err ? reject(err) : resolve(); });
  });
}

// Transporter (optional email). If creds not provided, we log the link to console.
function makeTransporter() {
  if (!config.EMAIL_USER || !config.EMAIL_PASS) return null;
  return nodemailer.createTransport({
    host: config.EMAIL_HOST,
    port: config.EMAIL_PORT,
    secure: false,
    auth: { user: config.EMAIL_USER, pass: config.EMAIL_PASS }
  });
}

// Routes
router.post('/register', registerValidation, handleValidationErrors, async (req, res) => {
  const { email, password } = req.body;
  try {
    const existing = await findUserByEmail(email);
    if (existing) return res.status(409).json({ success: false, message: 'Email already registered' });
    const hash = await bcrypt.hash(password, config.BCRYPT_ROUNDS);
    const user = await createUser(email, hash);
    const token = sign(user);
    return res.status(201).json({ success: true, user: { id: user.id, email: user.email }, token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

router.post('/login', loginValidation, handleValidationErrors, async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await findUserByEmail(email);
    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const token = sign({ id: user.id, email: user.email });
    return res.json({ success: true, user: { id: user.id, email: user.email }, token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

router.post('/forgot-password', forgotValidation, handleValidationErrors, async (req, res) => {
  const { email } = req.body;
  try {
    const user = await findUserByEmail(email);
    if (!user) return res.status(200).json({ success: true, message: 'If account exists, a reset email was sent' });
    const token = uuidv4().replace(/-/g, '') + uuidv4().replace(/-/g, '');
    const expiresAt = Date.now() + config.RESET_TOKEN_EXPIRES_IN;
    await saveResetToken(user.id, token, expiresAt);

    const resetLink = `${req.protocol}://${req.get('host')}/reset-password?token=${token}`;
    const transporter = makeTransporter();
    if (transporter) {
      await transporter.sendMail({
        from: config.EMAIL_USER,
        to: user.email,
        subject: 'Reset your cesizenRN password',
        text: `Reset your password: ${resetLink}`,
        html: `<p>Reset your password: <a href="${resetLink}">${resetLink}</a></p>`
      });
    } else {
      console.log('[DEV] Password reset link:', resetLink);
    }
    return res.json({ success: true, message: 'If account exists, a reset email was sent' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

router.post('/reset-password', resetValidation, handleValidationErrors, async (req, res) => {
  const { token, password } = req.body;
  try {
    const row = await getResetByToken(token);
    if (!row) return res.status(400).json({ success: false, message: 'Invalid token' });
    if (Date.now() > row.expires_at) {
      await deleteResetToken(row.id);
      return res.status(400).json({ success: false, message: 'Token expired' });
    }
    const hash = await bcrypt.hash(password, config.BCRYPT_ROUNDS);
    await updateUserPassword(row.user_id, hash);
    await deleteResetToken(row.id);
    return res.json({ success: true, message: 'Password updated' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

router.get('/me', async (req, res) => {
  // optional: use bearer token here as well
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, message: 'Token required' });
  try {
    const payload = jwt.verify(token, config.JWT_SECRET);
    const user = await findUserById(payload.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    return res.json({ success: true, user: { id: user.id, email: user.email } });
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
});

module.exports = router;
