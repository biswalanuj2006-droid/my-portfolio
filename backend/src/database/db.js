const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(__dirname, '../../data');
fs.mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(path.join(dataDir, 'portfolio.sqlite'));
db.exec('PRAGMA journal_mode = WAL');
db.exec(`
CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS projects (id INTEGER PRIMARY KEY, title TEXT NOT NULL, description TEXT DEFAULT '', technologies TEXT DEFAULT '[]', image TEXT DEFAULT '', github_url TEXT DEFAULT '', demo_url TEXT DEFAULT '', featured INTEGER DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS skills (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS experience (id INTEGER PRIMARY KEY, role TEXT NOT NULL, organization TEXT DEFAULT '', duration TEXT DEFAULT '', description TEXT DEFAULT '');
CREATE TABLE IF NOT EXISTS education (id INTEGER PRIMARY KEY, institution TEXT NOT NULL, degree TEXT DEFAULT '', details TEXT DEFAULT '', duration TEXT DEFAULT '');
CREATE TABLE IF NOT EXISTS certifications (id INTEGER PRIMARY KEY, title TEXT NOT NULL, issuer TEXT DEFAULT '', issue_date TEXT DEFAULT '', url TEXT DEFAULT '');
CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, subject TEXT DEFAULT '', message TEXT NOT NULL, is_read INTEGER DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
`);
const defaults = {
  name: 'Anuj Biswal', title: 'AI/ML Engineer · Full-Stack Developer', intro: 'I build practical software at the intersection of intelligent systems and thoughtful engineering.',
  about: 'B.Tech Computer Science student focused on AI & Machine Learning, backend engineering, and building useful products.',
  email: 'hello@example.com', github: 'https://github.com/biswalanuj2006-droid', linkedin: 'https://www.linkedin.com/in/anuj-biswal-ab9b5a37a/', resume: '', profile_image: ''
};
const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key,value) VALUES (?,?)');
for (const [key, value] of Object.entries(defaults)) insertSetting.run(key, value);

module.exports = db;
