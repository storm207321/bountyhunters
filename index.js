require('dotenv').config();
const http = require('http');
const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const compression = require('compression');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { OAuth2Client } = require('google-auth-library');

const app = express();
const PRIMARY_PORT = Number(process.env.PORT) || 80;
const FALLBACK_PORT = Number(process.env.FALLBACK_PORT) || 3000;

app.set('trust proxy', 1);

const DATA_DIR = path.join(__dirname, '..', 'data');
const LOCK_FILE = path.join(DATA_DIR, 'security_locks.json');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

function getOAuthClient(req) {
  const host = req && req.headers && req.headers.host ? req.headers.host : 'bountyhunters.com';
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || `http://${host}/auth/google/callback`;
  return new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    redirectUri
  );
}

app.use(helmet({
  hsts: false,
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https://lh3.googleusercontent.com"],
      connectSrc: ["'self'"],
      upgradeInsecureRequests: null
    }
  }
}));

app.use(compression());
app.use(express.json({ limit: '512kb' }));

app.use(session({
  name: 'bh_tactical_sid',
  secret: process.env.SESSION_SECRET || 'bh_default_tactical_key_2026_secure',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: 'auto',
    maxAge: 7 * 24 * 60 * 60 * 1000
  }
}));

function readLocks() {
  try {
    if (!fs.existsSync(LOCK_FILE)) return {};
    return JSON.parse(fs.readFileSync(LOCK_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function writeLockOnce(scope, record) {
  const locks = readLocks();
  if (locks[scope]) return false;
  locks[scope] = record;
  const tmpFile = `${LOCK_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(locks, null, 2), 'utf8');
  fs.renameSync(tmpFile, LOCK_FILE);
  return true;
}

function hashPin(pin, salt) {
  return crypto.scryptSync(pin, salt, 64).toString('hex');
}

function verifyPinHash(pin, salt, expectedHex) {
  const derived = Buffer.from(hashPin(pin, salt), 'hex');
  const stored = Buffer.from(expectedHex, 'hex');
  return derived.length === stored.length && crypto.timingSafeEqual(derived, stored);
}

function isFiveDigits(pin) {
  return typeof pin === 'string' && /^\d{5}$/.test(pin);
}

// ---------- Security Gate API ----------
app.get('/api/pin/status', (req, res) => {
  const locks = readLocks();
  res.json({
    site: {
      configured: Boolean(locks.site),
      unlocked: Boolean(req.session.siteUnlocked)
    },
    bounty: {
      configured: Boolean(locks.bounty),
      unlocked: Boolean(req.session.bountyUnlocked)
    }
  });
});

app.post('/api/pin/setup', (req, res) => {
  const { scope, pin, confirmPin } = req.body || {};
  if (scope !== 'site' && scope !== 'bounty') {
    return res.status(400).json({ error: 'Invalid security scope.' });
  }
  if (scope === 'bounty' && !req.session.siteUnlocked) {
    return res.status(403).json({ error: 'Unlock the primary site security gate first.' });
  }
  if (!isFiveDigits(pin) || pin !== confirmPin) {
    return res.status(400).json({ error: 'PIN must be 5 digits and match on both entries.' });
  }

  const locks = readLocks();
  if (locks[scope]) {
    return res.status(403).json({ error: 'This PIN is permanently locked and cannot be changed.' });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const created = writeLockOnce(scope, {
    pinHash: hashPin(pin, salt),
    salt,
    lockedAt: new Date().toISOString()
  });

  if (!created) {
    return res.status(403).json({ error: 'This PIN is permanently locked and cannot be changed.' });
  }

  if (scope === 'site') req.session.siteUnlocked = true;
  if (scope === 'bounty') req.session.bountyUnlocked = true;

  res.json({ ok: true, permanentlyLocked: true });
});

app.post('/api/pin/verify', (req, res) => {
  const { scope, pin } = req.body || {};
  if (scope !== 'site' && scope !== 'bounty') {
    return res.status(400).json({ error: 'Invalid security scope.' });
  }
  if (!isFiveDigits(pin)) {
    return res.status(400).json({ error: 'Enter all 5 digits.' });
  }

  const locks = readLocks();
  const lock = locks[scope];
  if (!lock) {
    return res.status(404).json({ error: 'PIN has not been initialized yet.' });
  }

  if (!verifyPinHash(pin, lock.salt, lock.pinHash)) {
    return res.status(401).json({ error: 'Access denied. Incorrect 5-digit PIN.' });
  }

  if (scope === 'site') req.session.siteUnlocked = true;
  if (scope === 'bounty') req.session.bountyUnlocked = true;

  res.json({ ok: true });
});

// ---------- Google OAuth 2.0 Authentication ----------
app.get('/auth/google', (req, res) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET ||
      process.env.GOOGLE_CLIENT_ID.startsWith('your_google_client_id')) {
    return res.status(503).send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Google OAuth Setup</title></head>
<body style="background:#06070a;color:#f8fafc;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;padding:24px;margin:0;">
  <div style="max-width:520px;background:#0d1017;border:1px solid #e11d48;border-radius:16px;padding:28px;">
    <h2 style="color:#fb7185;margin-top:0;">Google OAuth 2.0 Credentials Needed</h2>
    <p style="color:#cbd5e1;line-height:1.6;">Add <code>GOOGLE_CLIENT_ID</code> and <code>GOOGLE_CLIENT_SECRET</code> inside <code>.env</code> and restart the server.</p>
    <a href="/home.html" style="display:inline-block;margin-top:14px;color:#fff;background:#e11d48;padding:10px 18px;border-radius:10px;text-decoration:none;font-weight:600;">Return to Home</a>
  </div>
</body>
</html>`);
  }

  const oauthClient = getOAuthClient(req);
  const state = crypto.randomBytes(16).toString('hex');
  req.session.oauthState = state;
  const authUrl = oauthClient.generateAuthUrl({
    access_type: 'offline',
    scope: ['openid', 'email', 'profile'],
    state,
    prompt: 'select_account'
  });
  res.redirect(authUrl);
});

app.get('/auth/google/callback', async (req, res) => {
  try {
    const { code, state } = req.query;
    if (!code || state !== req.session.oauthState) {
      return res.status(400).send('Invalid OAuth state parameter.');
    }
    delete req.session.oauthState;

    const oauthClient = getOAuthClient(req);
    const { tokens } = await oauthClient.getToken(code);
    const ticket = await oauthClient.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID
    });
    const payload = ticket.getPayload();

    req.session.user = {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: payload.picture || ''
    };

    res.redirect('/home.html');
  } catch (err) {
    console.error('Google OAuth Callback Error:', err);
    res.status(500).send('Google authentication failed.');
  }
});

app.get('/api/auth/me', (req, res) => {
  res.json({ user: req.session.user || null });
});

app.post('/api/auth/logout', (req, res) => {
  delete req.session.user;
  res.json({ ok: true });
});

// ---------- Clean Route Aliases & Primary PIN Protection ----------
const CLEAN_ALIASES = {
  '/home': '/home.html',
  '/dashboard': '/dashboard.html',
  '/topic': '/topic.html',
  '/bounty': '/bounty.html'
};

const PROTECTED_PAGES = new Set(['/home.html', '/dashboard.html', '/topic.html', '/bounty.html']);

app.use((req, res, next) => {
  if (CLEAN_ALIASES[req.path]) {
    const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    return res.redirect(302, CLEAN_ALIASES[req.path] + qs);
  }
  if (PROTECTED_PAGES.has(req.path) && !req.session.siteUnlocked) {
    return res.redirect('/index.html');
  }
  next();
});

app.use(express.static(path.join(__dirname, '..', 'public'), {
  maxAge: '1h',
  etag: true
}));

const httpPrimary = http.createServer(app);
httpPrimary.on('error', err => {
  if (err.code === 'EACCES' || err.code === 'EADDRINUSE') {
    console.warn(`[BOUNTY HUNTER] Port ${PRIMARY_PORT} unavailable (${err.code}); running on Port ${FALLBACK_PORT}.`);
  } else {
    console.error('[BOUNTY HUNTER] Port 80 error:', err.message);
  }
});
httpPrimary.listen(PRIMARY_PORT, '0.0.0.0', () => {
  console.log(`[BOUNTY HUNTER] Live at http://bountyhunters.com (Port ${PRIMARY_PORT})`);
});

if (FALLBACK_PORT !== PRIMARY_PORT) {
  const httpFallback = http.createServer(app);
  httpFallback.on('error', err => {
    console.warn(`[BOUNTY HUNTER] Port ${FALLBACK_PORT} notice:`, err.message);
  });
  httpFallback.listen(FALLBACK_PORT, '0.0.0.0', () => {
    console.log(`[BOUNTY HUNTER] Also active at http://localhost:${FALLBACK_PORT}`);
  });
}