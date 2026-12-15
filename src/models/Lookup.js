'use strict';

const { getDb } = require('../config/database');

/**
 * Base class for the simple reference tables (id + name):
 * Course, ExpertiseArea, ProfessionalInterest. Subclasses declare
 * which table and id column they map to.
 */
class Lookup {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }

  /** @abstract */ static get table() { throw new Error('table not defined'); }
  /** @abstract */ static get idColumn() { throw new Error('idColumn not defined'); }
  /** Link table and its id column used to count assigned faculty. */
  static get linkTable() { return null; }

  static fromRow(row) {
    return row ? new this(row[this.idColumn], row.name) : null;
  }

  static findAll() {
    const rows = getDb().prepare(`SELECT * FROM ${this.table} ORDER BY name COLLATE NOCASE`).all();
    return rows.map((r) => this.fromRow(r));
  }

  /** All rows plus how many faculty members use each one. */
  static findAllWithUsage() {
    const link = this.linkTable;
    const rows = getDb()
      .prepare(
        `SELECT t.*, (SELECT COUNT(*) FROM ${link} l WHERE l.${this.idColumn} = t.${this.idColumn}) AS usage
         FROM ${this.table} t ORDER BY t.name COLLATE NOCASE`
      )
      .all();
    return rows.map((r) => Object.assign(this.fromRow(r), { usage: r.usage }));
  }

  static findById(id) {
    const row = getDb().prepare(`SELECT * FROM ${this.table} WHERE ${this.idColumn} = ?`).get(id);
    return this.fromRow(row);
  }

  static findByName(name) {
    const row = getDb()
      .prepare(`SELECT * FROM ${this.table} WHERE name = ? COLLATE NOCASE`)
      .get(String(name).trim());
    return this.fromRow(row);
  }

  static create(name) {
    const clean = String(name || '').trim();
    if (!clean) throw new Error('Name is required.');
    if (clean.length > 100) throw new Error('Name must be 100 characters or fewer.');
    if (this.findByName(clean)) throw new Error(`“${clean}” already exists.`);
    const info = getDb().prepare(`INSERT INTO ${this.table} (name) VALUES (?)`).run(clean);
    return this.findById(info.lastInsertRowid);
  }

  static delete(id) {
    return getDb().prepare(`DELETE FROM ${this.table} WHERE ${this.idColumn} = ?`).run(id).changes > 0;
  }
}

module.exports = Lookup;
