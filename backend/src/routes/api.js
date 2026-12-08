const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../database/db');
const auth = require('../middleware/auth');
const authController = require('../controllers/authController');
const content = require('../controllers/contentController');
const router = express.Router();
const uploadDir = path.join(__dirname, '../../uploads'); fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({ destination: uploadDir, filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '')}`) });
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => cb(null, /^(image\/(jpeg|png|webp)|application\/pdf)$/.test(file.mimetype)) });
router.post('/auth/login', authController.login);
router.get('/public/:table', content.publicList);
router.get('/settings', (req, res) => res.json(Object.fromEntries(db.prepare('SELECT key,value FROM settings').all().map(x => [x.key,x.value]))));
router.post('/contact', (req, res) => {
  const { name, email, subject = '', message } = req.body || {};
  if (!name || !/^\S+@\S+\.\S+$/.test(email || '') || !message || message.length > 5000) return res.status(400).json({ message: 'Enter a valid name, email and message (max 5000 characters).' });
  db.prepare('INSERT INTO messages (name,email,subject,message) VALUES (?,?,?,?)').run(name.trim(), email.trim(), subject.trim(), message.trim());
  res.status(201).json({ message: 'Message sent successfully.' });
});
router.use('/admin', auth);
router.get('/admin/overview', (req,res) => {
  const count = table => db.prepare(`SELECT COUNT(*) AS total FROM ${table}`).get().total;
  res.json({ projects: count('projects'), skills: count('skills'), certifications: count('certifications'), messages: count('messages') });
});
router.get('/admin/messages', (req,res) => res.json(db.prepare('SELECT * FROM messages ORDER BY id DESC').all()));
router.patch('/admin/messages/:id/read', (req,res) => { const r=db.prepare('UPDATE messages SET is_read=1 WHERE id=?').run(req.params.id); return r.changes ? res.json({message:'Marked as read.'}) : res.status(404).json({message:'Message not found.'}); });
router.delete('/admin/messages/:id', (req,res) => { const r=db.prepare('DELETE FROM messages WHERE id=?').run(req.params.id); return r.changes ? res.json({message:'Message deleted.'}) : res.status(404).json({message:'Message not found.'}); });
router.put('/admin/settings', (req,res) => {
  const allowed = ['name','title','intro','about','email','github','linkedin'];
  const stmt = db.prepare('INSERT INTO settings (key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value');
  const data = req.body || {};
  for (const key of allowed) if (data[key] !== undefined) stmt.run(key, String(data[key]));
  res.json({message:'Profile settings saved.'});
});
router.post('/admin/upload/:kind', upload.single('file'), (req,res) => {
  if (!req.file) return res.status(400).json({message:'Choose a JPG, PNG, WEBP image or PDF (max 5 MB).'});
  const url = `/uploads/${req.file.filename}`;
  if (req.params.kind === 'resume') db.prepare("INSERT INTO settings (key,value) VALUES ('resume',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(url);
  res.status(201).json({url, filename:req.file.filename});
});
router.get('/admin/:table', content.adminList);
router.post('/admin/:table', content.create);
router.put('/admin/:table/:id', content.update);
router.delete('/admin/:table/:id', content.remove);
module.exports = router;
