'use strict';

const { getDb } = require('../config/database');

/** University (class diagram: universityId, name). One university has many departments. */
class University {
  constructor(universityId, name) {
    this.universityId = universityId;
    this.name = name;
  }

  get id() { return this.universityId; }

  static fromRow(row) {
    return row ? new University(row.university_id, row.name) : null;
  }

  static findAll() {
    return getDb().prepare('SELECT * FROM university ORDER BY name COLLATE NOCASE').all().map(University.fromRow);
  }

  static findAllWithUsage() {
    return getDb()
      .prepare(
        `SELECT u.*,
           (SELECT COUNT(*) FROM department d WHERE d.university_id = u.university_id) AS departments,
           (SELECT COUNT(*) FROM faculty f JOIN department d ON d.department_id = f.department_id
             WHERE d.university_id = u.university_id) AS usage
         FROM university u ORDER BY u.name COLLATE NOCASE`
      )
      .all()
      .map((r) => Object.assign(University.fromRow(r), { departments: r.departments, usage: r.usage }));
  }

  static findById(id) {
    return University.fromRow(getDb().prepare('SELECT * FROM university WHERE university_id = ?').get(id));
  }

  static create(name) {
    const clean = String(name || '').trim();
    if (!clean) throw new Error('Name is required.');
    if (clean.length > 150) throw new Error('Name must be 150 characters or fewer.');
    const exists = getDb().prepare('SELECT 1 FROM university WHERE name = ? COLLATE NOCASE').get(clean);
    if (exists) throw new Error(`“${clean}” already exists.`);
    const info = getDb().prepare('INSERT INTO university (name) VALUES (?)').run(clean);
    return University.findById(info.lastInsertRowid);
  }

  /** Refuses to delete a university whose departments still hold faculty. */
  static delete(id) {
    const inUse = getDb()
      .prepare(
        `SELECT COUNT(*) AS n FROM faculty f JOIN department d ON d.department_id = f.department_id
         WHERE d.university_id = ?`
      )
      .get(id).n;
    if (inUse > 0) throw new Error('This university still has faculty members. Move or delete them first.');
    return getDb().prepare('DELETE FROM university WHERE university_id = ?').run(id).changes > 0;
  }
}

module.exports = University;
