'use strict';

const { getDb } = require('../config/database');
const Faculty = require('./Faculty');
const SearchDetails = require('./SearchDetails');

// Sort by name, ignoring academic titles.
const NAME_ORDER = "REPLACE(REPLACE(REPLACE(REPLACE(f.full_name, 'Dr. ', ''), 'Prof. ', ''), 'Professor ', ''), 'Eng. ', '') COLLATE NOCASE";

const BASE_SELECT = `
  SELECT f.*, d.name AS department_name, u.university_id, u.name AS university_name
  FROM faculty f
  JOIN department d ON d.department_id = f.department_id
  JOIN university u ON u.university_id = d.university_id`;

/**
 * FacultyManager (class diagram: add, delete, update, getAll, getById, search).
 * The data-access service for faculty records and their many-to-many links.
 */
class FacultyManager {
  /** Attach courses, expertise and interests to a list of Faculty. */
  static attachRelations(list) {
    if (list.length === 0) return list;
    const db = getDb();
    const ids = list.map((f) => f.facultyId);
    const marks = ids.map(() => '?').join(',');
    const byId = new Map(list.map((f) => [f.facultyId, f]));
    const load = (sql, key) => {
      for (const row of db.prepare(sql).all(...ids)) byId.get(row.faculty_id)[key].push({ id: row.id, name: row.name });
    };
    load(
      `SELECT fc.faculty_id, c.course_id AS id, c.name FROM faculty_course fc
       JOIN course c ON c.course_id = fc.course_id WHERE fc.faculty_id IN (${marks}) ORDER BY c.name`,
      'courses'
    );
    load(
      `SELECT fe.faculty_id, e.expertise_id AS id, e.name FROM faculty_expertise fe
       JOIN expertise_area e ON e.expertise_id = fe.expertise_id WHERE fe.faculty_id IN (${marks}) ORDER BY e.name`,
      'expertise'
    );
    load(
      `SELECT fi.faculty_id, p.interest_id AS id, p.name FROM faculty_interest fi
       JOIN professional_interest p ON p.interest_id = fi.interest_id WHERE fi.faculty_id IN (${marks}) ORDER BY p.name`,
      'interests'
    );
    return list;
  }

  static getAll() {
    const rows = getDb().prepare(`${BASE_SELECT} ORDER BY ${NAME_ORDER}`).all();
    return FacultyManager.attachRelations(rows.map(Faculty.fromRow));
  }

  static getById(id) {
    const row = getDb().prepare(`${BASE_SELECT} WHERE f.faculty_id = ?`).get(id);
    const faculty = Faculty.fromRow(row);
    return faculty ? FacultyManager.attachRelations([faculty])[0] : null;
  }

  static count() {
    return getDb().prepare('SELECT COUNT(*) AS n FROM faculty').get().n;
  }

  /**
   * Search with any combination of criteria. Returns { results, total }.
   * @param {SearchDetails} details
   * @param {{limit?: number, offset?: number}} page
   */
  static search(details = new SearchDetails(), { limit = null, offset = 0 } = {}) {
    const where = [];
    const params = [];
    if (details.name) {
      where.push('f.full_name LIKE ? ESCAPE \'\\\'');
      params.push(`%${details.name.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
    }
    if (details.university) { where.push('u.university_id = ?'); params.push(details.university); }
    if (details.department) { where.push('d.department_id = ?'); params.push(details.department); }
    if (details.course) {
      where.push('EXISTS (SELECT 1 FROM faculty_course x WHERE x.faculty_id = f.faculty_id AND x.course_id = ?)');
      params.push(details.course);
    }
    if (details.expertise) {
      where.push('EXISTS (SELECT 1 FROM faculty_expertise x WHERE x.faculty_id = f.faculty_id AND x.expertise_id = ?)');
      params.push(details.expertise);
    }
    if (details.interest) {
      where.push('EXISTS (SELECT 1 FROM faculty_interest x WHERE x.faculty_id = f.faculty_id AND x.interest_id = ?)');
      params.push(details.interest);
    }
    const clause = where.length ? ` WHERE ${where.join(' AND ')}` : '';
    const db = getDb();
    const total = db
      .prepare(
        `SELECT COUNT(*) AS n FROM faculty f JOIN department d ON d.department_id = f.department_id
         JOIN university u ON u.university_id = d.university_id${clause}`
      )
      .get(...params).n;
    let sql = `${BASE_SELECT}${clause} ORDER BY ${NAME_ORDER}`;
    const pageParams = [...params];
    if (limit) {
      sql += ' LIMIT ? OFFSET ?';
      pageParams.push(limit, offset);
    }
    const results = FacultyManager.attachRelations(db.prepare(sql).all(...pageParams).map(Faculty.fromRow));
    return { results, total };
  }

  /** True when another record already uses this email (case-insensitive). */
  static emailExists(email, excludeId = null) {
    return Boolean(
      getDb()
        .prepare('SELECT 1 FROM faculty WHERE email = ? COLLATE NOCASE AND faculty_id IS NOT ?')
        .get(String(email).trim(), excludeId)
    );
  }

  /** True when the same person (name) is already in this department. */
  static nameExistsInDepartment(name, departmentId, excludeId = null) {
    return Boolean(
      getDb()
        .prepare('SELECT 1 FROM faculty WHERE full_name = ? COLLATE NOCASE AND department_id = ? AND faculty_id IS NOT ?')
        .get(String(name).trim(), departmentId, excludeId)
    );
  }

  static writeLinks(db, facultyId, { courseIds = [], expertiseIds = [], interestIds = [] }) {
    db.prepare('DELETE FROM faculty_course WHERE faculty_id = ?').run(facultyId);
    db.prepare('DELETE FROM faculty_expertise WHERE faculty_id = ?').run(facultyId);
    db.prepare('DELETE FROM faculty_interest WHERE faculty_id = ?').run(facultyId);
    const c = db.prepare('INSERT OR IGNORE INTO faculty_course (course_id, faculty_id) VALUES (?, ?)');
    const e = db.prepare('INSERT OR IGNORE INTO faculty_expertise (expertise_id, faculty_id) VALUES (?, ?)');
    const i = db.prepare('INSERT OR IGNORE INTO faculty_interest (interest_id, faculty_id) VALUES (?, ?)');
    courseIds.forEach((id) => c.run(id, facultyId));
    expertiseIds.forEach((id) => e.run(id, facultyId));
    interestIds.forEach((id) => i.run(id, facultyId));
  }

  /**
   * Insert a validated record. `data` is the clean output of FacultyValidator.
   * @returns {Faculty}
   */
  static add(data) {
    const db = getDb();
    const id = db.transaction(() => {
      const info = db
        .prepare(
          `INSERT INTO faculty (department_id, full_name, designation, email, phone, photo_path)
           VALUES (@departmentId, @name, @designation, @email, @phoneNumber, @photo)`
        )
        .run({ ...data, photo: data.photo || null, phoneNumber: data.phoneNumber || null });
      FacultyManager.writeLinks(db, info.lastInsertRowid, data);
      return info.lastInsertRowid;
    })();
    return FacultyManager.getById(id);
  }

  /** Update a validated record; links are replaced. Photo is kept unless a new one is given. */
  static update(id, data) {
    const db = getDb();
    db.transaction(() => {
      const current = db.prepare('SELECT photo_path FROM faculty WHERE faculty_id = ?').get(id);
      if (!current) throw new Error('Faculty member not found.');
      let photo = current.photo_path;
      if (data.removePhoto) photo = null;
      if (data.photo) photo = data.photo;
      db.prepare(
        `UPDATE faculty SET department_id = @departmentId, full_name = @name, designation = @designation,
           email = @email, phone = @phoneNumber, photo_path = @photo WHERE faculty_id = @id`
      ).run({ ...data, id, photo, phoneNumber: data.phoneNumber || null });
      FacultyManager.writeLinks(db, id, data);
    })();
    return FacultyManager.getById(id);
  }

  static delete(id) {
    return getDb().prepare('DELETE FROM faculty WHERE faculty_id = ?').run(id).changes > 0;
  }
}

module.exports = FacultyManager;
