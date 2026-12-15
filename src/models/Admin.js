'use strict';

const bcrypt = require('bcryptjs');
const { getDb } = require('../config/database');

// Compared against when a username is unknown, so timing stays the same.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10);

/** Admin account (class diagram: adminId, username, passwordHash). */
class Admin {
  constructor(adminId, username, passwordHash) {
    this.adminId = adminId;
    this.username = username;
    this.passwordHash = passwordHash;
  }

  static fromRow(row) {
    return row ? new Admin(row.admin_id, row.username, row.password_hash) : null;
  }

  static findByUsername(username) {
    return Admin.fromRow(
      getDb().prepare('SELECT * FROM admin WHERE username = ? COLLATE NOCASE').get(String(username || '').trim())
    );
  }

  static findById(id) {
    return Admin.fromRow(getDb().prepare('SELECT * FROM admin WHERE admin_id = ?').get(id));
  }

  static create(username, password) {
    const hash = bcrypt.hashSync(password, 10);
    const info = getDb().prepare('INSERT INTO admin (username, password_hash) VALUES (?, ?)').run(username, hash);
    return Admin.findById(info.lastInsertRowid);
  }

  verifyPassword(password) {
    return bcrypt.compareSync(String(password || ''), this.passwordHash);
  }

  /**
   * Check credentials. Returns the Admin, or null. A dummy compare runs for
   * unknown usernames so response time does not reveal which usernames exist.
   */
  static authenticate(username, password) {
    const admin = Admin.findByUsername(username);
    if (!admin) {
      bcrypt.compareSync(String(password || ''), DUMMY_HASH);
      return null;
    }
    return admin.verifyPassword(password) ? admin : null;
  }

  /** Session-safe representation (no hash). */
  toSession() {
    return { adminId: this.adminId, username: this.username };
  }
}

module.exports = Admin;
