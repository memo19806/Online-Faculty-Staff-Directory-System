'use strict';

/**
 * Database connection (SQLite).
 * The schema follows the project's ERD: university, department, faculty,
 * course, expertise_area, professional_interest, admin and the three
 * many-to-many link tables.
 */
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const SCHEMA = `
CREATE TABLE IF NOT EXISTS university (
  university_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name          VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS department (
  department_id INTEGER PRIMARY KEY AUTOINCREMENT,
  university_id INTEGER NOT NULL REFERENCES university(university_id) ON DELETE CASCADE,
  name          VARCHAR(100) NOT NULL,
  UNIQUE (university_id, name)
);

CREATE TABLE IF NOT EXISTS faculty (
  faculty_id    INTEGER PRIMARY KEY AUTOINCREMENT,
  department_id INTEGER NOT NULL REFERENCES department(department_id) ON DELETE RESTRICT,
  full_name     VARCHAR(100) NOT NULL,
  designation   VARCHAR(50)  NOT NULL,
  email         VARCHAR(100) NOT NULL UNIQUE COLLATE NOCASE,
  phone         VARCHAR(20),
  photo_path    VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS course (
  course_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name      VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS expertise_area (
  expertise_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name         VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS professional_interest (
  interest_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name        VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS faculty_course (
  course_id  INTEGER NOT NULL REFERENCES course(course_id) ON DELETE CASCADE,
  faculty_id INTEGER NOT NULL REFERENCES faculty(faculty_id) ON DELETE CASCADE,
  PRIMARY KEY (course_id, faculty_id)
);

CREATE TABLE IF NOT EXISTS faculty_expertise (
  expertise_id INTEGER NOT NULL REFERENCES expertise_area(expertise_id) ON DELETE CASCADE,
  faculty_id   INTEGER NOT NULL REFERENCES faculty(faculty_id) ON DELETE CASCADE,
  PRIMARY KEY (expertise_id, faculty_id)
);

CREATE TABLE IF NOT EXISTS faculty_interest (
  interest_id INTEGER NOT NULL REFERENCES professional_interest(interest_id) ON DELETE CASCADE,
  faculty_id  INTEGER NOT NULL REFERENCES faculty(faculty_id) ON DELETE CASCADE,
  PRIMARY KEY (interest_id, faculty_id)
);

CREATE TABLE IF NOT EXISTS admin (
  admin_id      INTEGER PRIMARY KEY AUTOINCREMENT,
  username      VARCHAR(50)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL
);
`;

let db = null;

/**
 * Open (or return) the shared connection.
 * DB_FILE=':memory:' gives an isolated in-memory database (used by tests).
 */
function getDb() {
  if (db) return db;
  const file = process.env.DB_FILE || path.join(__dirname, '..', '..', 'data', 'directory.db');
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
  db = new Database(file);
  db.pragma('foreign_keys = ON');
  db.exec(SCHEMA);
  return db;
}

/** Close the connection (tests call this between suites). */
function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}

module.exports = { getDb, closeDb, SCHEMA };
