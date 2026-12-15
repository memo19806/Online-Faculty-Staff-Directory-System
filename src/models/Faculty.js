'use strict';

/**
 * Faculty entity (class diagram: facultyId, name, designation, email,
 * phoneNumber, photo). Carries its department/university and the
 * courses, expertise areas and professional interests linked to it.
 */
class Faculty {
  constructor({
    facultyId = null,
    name = '',
    designation = '',
    email = '',
    phoneNumber = '',
    photo = null,
    departmentId = null,
    departmentName = null,
    universityId = null,
    universityName = null,
    courses = [],
    expertise = [],
    interests = [],
  } = {}) {
    this.facultyId = facultyId;
    this.name = name;
    this.designation = designation;
    this.email = email;
    this.phoneNumber = phoneNumber;
    this.photo = photo;
    this.departmentId = departmentId;
    this.departmentName = departmentName;
    this.universityId = universityId;
    this.universityName = universityName;
    this.courses = courses;
    this.expertise = expertise;
    this.interests = interests;
  }

  get id() { return this.facultyId; }

  /** Up to two initials for the avatar shown when there is no photo. */
  get initials() {
    const parts = this.name
      .replace(/^(dr|prof|professor|eng|mr|mrs|ms)\.?\s+/i, '')
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return '?';
    const first = parts[0][0];
    const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
    return (first + last).toUpperCase();
  }

  static fromRow(row) {
    if (!row) return null;
    return new Faculty({
      facultyId: row.faculty_id,
      name: row.full_name,
      designation: row.designation,
      email: row.email,
      phoneNumber: row.phone || '',
      photo: row.photo_path || null,
      departmentId: row.department_id,
      departmentName: row.department_name || null,
      universityId: row.university_id || null,
      universityName: row.university_name || null,
    });
  }
}

module.exports = Faculty;
