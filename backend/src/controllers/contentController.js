const db = require('../database/db');

const tables = {
  projects: ['title', 'description', 'technologies', 'image', 'github_url', 'demo_url', 'featured'],
  skills: ['name', 'category'],
  experience: ['role', 'organization', 'duration', 'description'],
  education: ['institution', 'degree', 'details', 'duration'],
  certifications: ['title', 'issuer', 'issue_date', 'url'],
};

const jsonFields = new Set(['technologies']);

// Return a normalized row for the client: `technologies` as an array and
// boolean flags as booleans (raw SQLite stores them as strings/numbers).
function normalize(table, row) {
  if (!row) return row;
  const out = { ...row };
  if (out.technologies !== undefined) {
    try {
      out.technologies = JSON.parse(out.technologies);
    } catch {
      out.technologies = [];
    }
  }
  if (out.featured !== undefined) out.featured = Boolean(out.featured);
  return out;
}

function clean(table, body) {
  const allowed = tables[table];
  const data = {};
  for (const key of allowed) {
    if (body[key] === undefined) continue;
    let value = body[key];
    if (jsonFields.has(key)) {
      value = JSON.stringify(Array.isArray(value) ? value : String(value).split(',').map((x) => x.trim()).filter(Boolean));
    }
    if (key === 'featured') value = value ? 1 : 0;
    data[key] = value;
  }
  return data;
}

const parse = (table, row) => normalize(table, row);

exports.publicList = (req, res) => {
  const { table } = req.params;
  if (!tables[table]) return res.status(404).json({ message: 'Content not found.' });
  const order = table === 'projects' ? 'ORDER BY featured DESC, id DESC' : 'ORDER BY id DESC';
  const rows = db.prepare(`SELECT * FROM ${table} ${order}`).all();
  res.json(rows.map((row) => parse(table, row)));
};

exports.adminList = (req, res) => {
  const { table } = req.params;
  if (!tables[table]) return res.status(404).json({ message: 'Content not found.' });
  const rows = db.prepare(`SELECT * FROM ${table} ORDER BY id DESC`).all();
  res.json(rows.map((row) => parse(table, row)));
};

exports.create = (req, res) => {
  const { table } = req.params;
  if (!tables[table]) return res.status(404).json({ message: 'Content not found.' });
  const data = clean(table, req.body || {});
  const required = table === 'projects' ? 'title' : table === 'skills' ? 'name' : table === 'experience' ? 'role' : table === 'education' ? 'institution' : 'title';
  if (!data[required]) return res.status(400).json({ message: `${required} is required.` });
  const keys = Object.keys(data);
  const result = db
    .prepare(`INSERT INTO ${table} (${keys.join(',')}) VALUES (${keys.map(() => '?').join(',')})`)
    .run(...keys.map((k) => data[k]));
  res.status(201).json(parse(table, db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(result.lastInsertRowid)));
};

exports.update = (req, res) => {
  const { table, id } = req.params;
  if (!tables[table]) return res.status(404).json({ message: 'Content not found.' });
  const data = clean(table, req.body || {});
  const keys = Object.keys(data);
  if (!keys.length) return res.status(400).json({ message: 'No valid fields supplied.' });
  const result = db
    .prepare(`UPDATE ${table} SET ${keys.map((k) => `${k} = ?`).join(',')} WHERE id = ?`)
    .run(...keys.map((k) => data[k]), id);
  if (!result.changes) return res.status(404).json({ message: 'Record not found.' });
  res.json(parse(table, db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(id)));
};

exports.remove = (req, res) => {
  const { table, id } = req.params;
  if (!tables[table]) return res.status(404).json({ message: 'Content not found.' });
  const result = db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id);
  if (!result.changes) return res.status(404).json({ message: 'Record not found.' });
  res.json({ message: 'Record deleted.' });
};

exports.tables = tables;
