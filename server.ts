import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';

const PORT = 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const DB_PATH = path.resolve(DATA_DIR, 'clinic.db');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    patient_name TEXT NOT NULL,
    mobile_number TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    treatment TEXT NOT NULL,
    preferred_date TEXT NOT NULL,
    preferred_time TEXT NOT NULL,
    message TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'Pending',
    coordinator_notes TEXT NOT NULL DEFAULT '',
    notify_whatsapp INTEGER NOT NULL DEFAULT 1,
    notify_email INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    mobile_number TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'New',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS clinic_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

const SESSION_SECRET =
  process.env.CLINIC_SESSION_SECRET && process.env.CLINIC_SESSION_SECRET.trim().length >= 16
    ? process.env.CLINIC_SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const VALID_STATUSES = new Set(['Pending', 'Confirmed', 'Rescheduled', 'Completed', 'Cancelled']);
const VALID_MOBILE_REGEX = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;
const VALID_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return raw.trim();
}

function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasscodeHash(passcode: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function timingSafeStringMatch(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'coordinator',
      exp: Date.now() + 8 * 60 * 60 * 1000,
      nonce: crypto.randomBytes(12).toString('hex'),
    }),
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  if (!payload || !signature) return false;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (!timingSafeStringMatch(signature, expectedSig)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'coordinator' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function getEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function getStoredPasscodeHash(): string | null {
  const row = db
    .prepare('SELECT value FROM clinic_settings WHERE key = ?')
    .get('admin_passcode_hash') as { value: string } | undefined;
  return row ? row.value : null;
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Coordinator sign-in required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  next();
}

async function dispatchOptionalWebhook(envKey: string, payload: Record<string, unknown>): Promise<void> {
  const rawUrl = (process.env[envKey] || '').trim();
  if (!rawUrl) return;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
    const host = parsed.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1' || host === '169.254.169.254') return;
    await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // Non-blocking integration dispatch
  }
}

function mapAppointmentRow(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    referenceCode: String(row.reference_code),
    patientName: String(row.patient_name),
    mobileNumber: String(row.mobile_number),
    email: String(row.email || ''),
    treatment: String(row.treatment),
    preferredDate: String(row.preferred_date),
    preferredTime: String(row.preferred_time),
    message: String(row.message || ''),
    status: String(row.status),
    coordinatorNotes: String(row.coordinator_notes || ''),
    notifyWhatsapp: Boolean(row.notify_whatsapp),
    notifyEmail: Boolean(row.notify_email),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function buildReferenceCode(): string {
  const stamp = Date.now().toString().slice(-4);
  const rand = crypto.randomInt(100, 999);
  return `DC-${stamp}${rand}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', clinic: 'DentaCure Dental Clinic' });
  });

  app.post('/api/appointments', async (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const patientName = sanitizeText(body.patientName, 120);
    const rawMobile = sanitizeText(body.mobileNumber, 24).replace(/\s+/g, '');
    const email = sanitizeText(body.email, 160);
    const treatment = sanitizeText(body.treatment, 120);
    const preferredDate = sanitizeText(body.preferredDate, 20);
    const preferredTime = sanitizeText(body.preferredTime, 60);
    const message = sanitizeText(body.message, 800);
    const consent = body.consent === true;

    if (patientName.length < 2) {
      res.status(400).json({ error: 'Please enter the patient full name.' });
      return;
    }
    if (!VALID_MOBILE_REGEX.test(rawMobile)) {
      res.status(400).json({
        error: 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).',
      });
      return;
    }
    if (email && !VALID_EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address or leave it blank.' });
      return;
    }
    if (!treatment) {
      res.status(400).json({ error: 'Please select a treatment or consultation type.' });
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      res.status(400).json({ error: 'Please select a preferred appointment date.' });
      return;
    }
    if (!preferredTime) {
      res.status(400).json({ error: 'Please select a preferred time slot.' });
      return;
    }
    if (!consent) {
      res.status(400).json({ error: 'Please accept the patient privacy consent to proceed.' });
      return;
    }

    const nowIso = new Date().toISOString();
    const referenceCode = buildReferenceCode();
    const normalizedMobile = normalizeIndianMobile(rawMobile);

    const stmt = db.prepare(`
      INSERT INTO appointments (
        reference_code, patient_name, mobile_number, email, treatment,
        preferred_date, preferred_time, message, status, coordinator_notes,
        notify_whatsapp, notify_email, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending', '', 1, ?, ?, ?)
    `);

    const info = stmt.run(
      referenceCode,
      patientName,
      normalizedMobile,
      email,
      treatment,
      preferredDate,
      preferredTime,
      message,
      email ? 1 : 0,
      nowIso,
      nowIso,
    );

    const created = db
      .prepare('SELECT * FROM appointments WHERE id = ?')
      .get(Number(info.lastInsertRowid)) as Record<string, unknown>;

    void dispatchOptionalWebhook('WHATSAPP_WEBHOOK_URL', {
      event: 'appointment.requested',
      referenceCode,
      treatment,
      preferredDate,
      preferredTime,
    });
    void dispatchOptionalWebhook('EMAIL_WEBHOOK_URL', {
      event: 'appointment.requested',
      referenceCode,
      treatment,
      preferredDate,
      preferredTime,
    });
    void dispatchOptionalWebhook('CRM_WEBHOOK_URL', {
      event: 'appointment.requested',
      referenceCode,
      treatment,
      preferredDate,
      preferredTime,
    });

    res.status(201).json({
      appointment: mapAppointmentRow(created),
      notice:
        'Appointment request received. Our clinic coordinator will call or message you to confirm the final slot.',
    });
  });

  app.post('/api/enquiries', (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const name = sanitizeText(body.name, 120);
    const rawMobile = sanitizeText(body.mobileNumber, 24).replace(/\s+/g, '');
    const email = sanitizeText(body.email, 160);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, 1000);

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your name.' });
      return;
    }
    if (!VALID_MOBILE_REGEX.test(rawMobile)) {
      res.status(400).json({
        error: 'Please enter a valid 10-digit Indian mobile number.',
      });
      return;
    }
    if (email && !VALID_EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (message.length < 5) {
      res.status(400).json({ error: 'Please enter your enquiry message.' });
      return;
    }

    const nowIso = new Date().toISOString();
    const normalizedMobile = normalizeIndianMobile(rawMobile);
    const stmt = db.prepare(`
      INSERT INTO enquiries (name, mobile_number, email, subject, message, status, created_at)
      VALUES (?, ?, ?, ?, ?, 'New', ?)
    `);
    const info = stmt.run(
      name,
      normalizedMobile,
      email,
      subject || 'General Clinic Enquiry',
      message,
      nowIso,
    );

    const created = db
      .prepare('SELECT * FROM enquiries WHERE id = ?')
      .get(Number(info.lastInsertRowid)) as Record<string, unknown>;

    res.status(201).json({
      enquiry: {
        id: Number(created.id),
        name: String(created.name),
        mobileNumber: String(created.mobile_number),
        email: String(created.email || ''),
        subject: String(created.subject),
        message: String(created.message),
        status: String(created.status),
        createdAt: String(created.created_at),
      },
    });
  });

  app.get('/api/admin/status', (_req, res) => {
    const envPasscode = getEnvPasscode();
    const storedHash = getStoredPasscodeHash();
    res.json({
      configured: Boolean(envPasscode || storedHash),
      envManaged: Boolean(envPasscode),
    });
  });

  app.post('/api/admin/setup', (req, res) => {
    const envPasscode = getEnvPasscode();
    if (envPasscode) {
      res.status(403).json({
        error: 'Admin passcode is managed via server configuration.',
      });
      return;
    }
    const existing = getStoredPasscodeHash();
    if (existing) {
      res.status(409).json({
        error: 'Coordinator passcode has already been claimed. Please sign in.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const passcode = sanitizeText(body.passcode, 100);
    if (passcode.length < 6) {
      res.status(400).json({ error: 'Choose a passcode with at least 6 characters.' });
      return;
    }

    const hashed = hashPasscode(passcode);
    const result = db
      .prepare('INSERT OR IGNORE INTO clinic_settings (key, value) VALUES (?, ?)')
      .run('admin_passcode_hash', hashed);

    if (result.changes === 0) {
      res.status(409).json({
        error: 'Coordinator passcode has already been claimed. Please sign in.',
      });
      return;
    }

    const token = signSessionToken();
    res.status(201).json({ token });
  });

  app.post('/api/admin/login', (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const passcode = sanitizeText(body.passcode, 100);
    if (!passcode) {
      res.status(400).json({ error: 'Passcode is required.' });
      return;
    }

    const envPasscode = getEnvPasscode();
    if (envPasscode) {
      if (!timingSafeStringMatch(passcode, envPasscode)) {
        res.status(401).json({ error: 'Incorrect coordinator passcode.' });
        return;
      }
      res.json({ token: signSessionToken() });
      return;
    }

    const storedHash = getStoredPasscodeHash();
    if (!storedHash) {
      res.status(400).json({ error: 'Coordinator passcode is not configured yet.' });
      return;
    }

    if (!verifyPasscodeHash(passcode, storedHash)) {
      res.status(401).json({ error: 'Incorrect coordinator passcode.' });
      return;
    }

    res.json({ token: signSessionToken() });
  });

  app.get('/api/admin/appointments', requireAdminAuth, (req, res) => {
    const statusFilter = sanitizeText(req.query.status, 30);
    let rows: Record<string, unknown>[];
    if (statusFilter && statusFilter !== 'All' && VALID_STATUSES.has(statusFilter)) {
      rows = db
        .prepare('SELECT * FROM appointments WHERE status = ? ORDER BY created_at DESC LIMIT 200')
        .all(statusFilter) as Record<string, unknown>[];
    } else {
      rows = db
        .prepare('SELECT * FROM appointments ORDER BY created_at DESC LIMIT 200')
        .all() as Record<string, unknown>[];
    }

    const enquiryRows = db
      .prepare('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 100')
      .all() as Record<string, unknown>[];

    res.json({
      appointments: rows.map(mapAppointmentRow),
      enquiries: enquiryRows.map((row) => ({
        id: Number(row.id),
        name: String(row.name),
        mobileNumber: String(row.mobile_number),
        email: String(row.email || ''),
        subject: String(row.subject),
        message: String(row.message),
        status: String(row.status),
        createdAt: String(row.created_at),
      })),
      integrations: {
        whatsappConfigured: Boolean(process.env.WHATSAPP_WEBHOOK_URL),
        emailConfigured: Boolean(process.env.EMAIL_WEBHOOK_URL),
        googleCalendarReady: true,
        crmConfigured: Boolean(process.env.CRM_WEBHOOK_URL),
      },
    });
  });

  app.patch('/api/admin/appointments/:id', requireAdminAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid appointment ID.' });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const status = sanitizeText(body.status, 30);
    const coordinatorNotes = sanitizeText(body.coordinatorNotes, 600);

    if (!VALID_STATUSES.has(status)) {
      res.status(400).json({ error: 'Invalid appointment status.' });
      return;
    }

    const nowIso = new Date().toISOString();
    const result = db
      .prepare('UPDATE appointments SET status = ?, coordinator_notes = ?, updated_at = ? WHERE id = ?')
      .run(status, coordinatorNotes, nowIso, id);

    if (result.changes === 0) {
      res.status(404).json({ error: 'Appointment request not found.' });
      return;
    }

    const updated = db
      .prepare('SELECT * FROM appointments WHERE id = ?')
      .get(id) as Record<string, unknown>;

    res.json({ appointment: mapAppointmentRow(updated) });
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DentaCure server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
