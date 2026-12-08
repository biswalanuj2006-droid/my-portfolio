const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database/db');
const { jwtSecret, jwtExpiresIn } = require('../config/env');
exports.login = (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ message: 'Username and password are required.' });
  const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);
  if (!admin || !bcrypt.compareSync(password, admin.password_hash)) return res.status(401).json({ message: 'Invalid credentials.' });
  const token = jwt.sign({ id: admin.id, username: admin.username }, jwtSecret, { expiresIn: jwtExpiresIn });
  res.json({ token, username: admin.username });
};
