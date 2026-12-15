'use strict';

const { getDb } = require('../config/database');

/** Department (ERD: department). Belongs to one university. */
class Department {
  constructor(departmentId, universityId, name, universityName = null) {
    this.departmentId = departmentId;
    this.universityId = universityId;
    this.name = name;
    this.universityName = universityName;
  }

  get id() { return this.departmentId; }

  static fromRow(row) {
    return row ? new Department(row.department_id, row.university_id, row.name, row.university_name || null) : null;
  }

  static findAll() {
    return getDb()
      .prepare(
        `SELECT d.*, u.name AS university_name FROM department d
         JOIN university u ON u.university_id = d.university_id
         ORDER BY u.name COLLATE NOCASE, d.name COLLATE NOCASE`
      )
      .all()
      .map(Department.fromRow);
  }

  static findAllWithUsage() {
    return getDb()
      .prepare(
        `SELECT d.*, u.name AS university_name,
           (SELECT COUNT(*) FROM faculty f WHERE f.department_id = d.department_id) AS usage
         FROM department d JOIN university u ON u.university_id = d.university_id
         ORDER BY u.name COLLATE NOCASE, d.name COLLATE NOCASE`
      )
      .all()
      .map((r) => Object.assign(Department.fromRow(r), { usage: r.usage }));
  }

  /** Departments grouped by university, for <optgroup> selects. */
  static groupedByUniversity() {
    const groups = new Map();
    for (const d of Department.findAll()) {
      if (!groups.has(d.universityId)) groups.set(d.universityId, { universityId: d.universityId, universityName: d.universityName, departments: [] });
      groups.get(d.universityId).departments.push(d);
    }
    return [...groups.values()];
  }

  static findById(id) {
    return Department.fromRow(
      getDb()
        .prepare(
          `SELECT d.*, u.name AS university_name FROM department d
           JOIN university u ON u.university_id = d.university_id WHERE d.department_id = ?`
        )
        .get(id)
    );
  }

  static create(universityId, name) {
    const clean = String(name || '').trim();
    if (!clean) throw new Error('Name is required.');
    if (clean.length > 100) throw new Error('Name must be 100 characters or fewer.');
    const uni = getDb().prepare('SELECT 1 FROM university WHERE university_id = ?').get(universityId);
    if (!uni) throw new Error('Choose a university for the department.');
    const exists = getDb()
      .prepare('SELECT 1 FROM department WHERE university_id = ? AND name = ? COLLATE NOCASE')
      .get(universityId, clean);
    if (exists) throw new Error(`“${clean}” already exists at that university.`);
    const info = getDb().prepare('INSERT INTO department (university_id, name) VALUES (?, ?)').run(universityId, clean);
    return Department.findById(info.lastInsertRowid);
  }

  static delete(id) {
    const inUse = getDb().prepare('SELECT COUNT(*) AS n FROM faculty WHERE department_id = ?').get(id).n;
    if (inUse > 0) throw new Error('This department still has faculty members. Move or delete them first.');
    return getDb().prepare('DELETE FROM department WHERE department_id = ?').run(id).changes > 0;
  }
}

module.exports = Department;
