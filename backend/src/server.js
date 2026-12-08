
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const path = require('path');
const db = require('./database/db');
const { port, clientOrigin, jwtSecret } = require('./config/env');

if (!jwtSecret || jwtSecret.length < 32) {
    throw new Error(
        'Set JWT_SECRET to a random value of at least 32 characters in backend/.env'
    );
}

const app = express();

// Security middleware
app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

app.use(cors({ origin: clientOrigin }));

app.use(express.json({ limit: '1mb' }));

// Static uploads
app.use('/uploads', express.static(
    path.join(__dirname, '../uploads')
));

// Authentication rate limiter
app.use('/api/auth', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false
}));

// API routes
app.use('/api', require('./routes/api'));

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err);

    if (err instanceof require('multer').MulterError) {
        return res.status(400).json({
            message: err.message
        });
    }

    res.status(500).json({
        message: 'Internal server error.'
    });
});

// Admin account initialization
const username = process.env.ADMIN_USERNAME || 'admin';
const password = process.env.ADMIN_PASSWORD;

if (password) {
    const existingAdmin = db.prepare(
        'SELECT id FROM admins WHERE username = ? COLLATE NOCASE'
    ).get(username);

    const hashedPassword = bcrypt.hashSync(password, 12);

    if (existingAdmin) {
        db.prepare(
            'UPDATE admins SET username = ?, password_hash = ? WHERE id = ?'
        ).run(username, hashedPassword, existingAdmin.id);

        console.log('Admin account updated successfully.');
    } else {
        db.prepare(
            'INSERT INTO admins (username, password_hash) VALUES (?, ?)'
        ).run(username, hashedPassword);

        console.log('Admin account created successfully.');
    }
} else {
    console.log('ADMIN_PASSWORD not configured. Admin initialization skipped.');
}

// Start server
app.listen(port, () => {
    console.log(`Portfolio API running at http://localhost:${port}`);
});
