'use strict';

const FacultyManager = require('../models/FacultyManager');
const Department = require('../models/Department');
const { getDb } = require('../config/database');

// Practical email check: one @, no spaces, a dot in the domain, sensible TLD.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
// Digits with optional +, spaces, dashes, dots and parentheses; 7–15 digits.
const PHONE_RE = /^\+?[\d\s().-]+$/;

const DESIGNATIONS = [
  'Professor',
  'Associate Professor',
  'Assistant Professor',
  'Senior Lecturer',
  'Lecturer',
  'Teaching Assistant',
  'Research Fellow',
  'Head of Department',
  'Dean',
];

/** Normalise a single value or array from a form into an array of positive ints. */
function toIdList(value) {
  const list = Array.isArray(value) ? value : value === undefined || value === '' ? [] : [value];
  return [...new Set(list.map((v) => Number.parseInt(v, 10)).filter((n) => Number.isInteger(n) && n > 0))];
}

function existingIds(table, column, ids) {
  if (ids.length === 0) return [];
  const marks = ids.map(() => '?').join(',');
  return getDb()
    .prepare(`SELECT ${column} AS id FROM ${table} WHERE ${column} IN (${marks})`)
    .all(...ids)
    .map((r) => r.id);
}

/**
 * Validates faculty form input (US-8): required fields, email format,
 * duplicate records. Runs every check and reports all errors at once,
 * matching the activity diagram's parallel "check duplicates" and
 * "validate email" branches that join before saving.
 *
 * @param {object} input raw form body
 * @param {{excludeId?: number}} options pass the record id when updating
 * @returns {{valid: boolean, errors: Record<string,string>, data: object}}
 */
function validate(input = {}, { excludeId = null } = {}) {
  const errors = {};
  const data = {
    name: String(input.name || '').trim().replace(/\s+/g, ' '),
    designation: String(input.designation || '').trim(),
    email: String(input.email || '').trim().toLowerCase(),
    phoneNumber: String(input.phoneNumber || '').trim(),
    departmentId: Number.parseInt(input.departmentId, 10) || null,
    courseIds: toIdList(input.courseIds),
    expertiseIds: toIdList(input.expertiseIds),
    interestIds: toIdList(input.interestIds),
    removePhoto: input.removePhoto === 'on' || input.removePhoto === '1' || input.removePhoto === true,
  };

  // Required fields
  if (!data.name) errors.name = 'Enter the faculty member’s full name.';
  else if (data.name.length > 100) errors.name = 'Name must be 100 characters or fewer.';

  if (!data.designation) errors.designation = 'Enter a designation, such as Associate Professor.';
  else if (data.designation.length > 50) errors.designation = 'Designation must be 50 characters or fewer.';

  if (!data.departmentId) errors.departmentId = 'Choose the department this person belongs to.';
  else if (!Department.findById(data.departmentId)) errors.departmentId = 'That department no longer exists. Choose another.';

  // Email format
  if (!data.email) errors.email = 'Enter an email address.';
  else if (data.email.length > 100) errors.email = 'Email must be 100 characters or fewer.';
  else if (!EMAIL_RE.test(data.email)) errors.email = 'Enter a valid email address, like name@university.edu.';

  // Phone (optional)
  if (data.phoneNumber) {
    const digits = data.phoneNumber.replace(/\D/g, '');
    if (!PHONE_RE.test(data.phoneNumber) || digits.length < 7 || digits.length > 15) {
      errors.phoneNumber = 'Enter a phone number of 7 to 15 digits, for example +1 555 010 2030.';
    } else if (data.phoneNumber.length > 20) {
      errors.phoneNumber = 'Phone number must be 20 characters or fewer.';
    }
  }

  // Duplicate records
  if (!errors.email && FacultyManager.emailExists(data.email, excludeId)) {
    errors.email = 'Another faculty member already uses this email address.';
  }
  if (!errors.name && !errors.departmentId && FacultyManager.nameExistsInDepartment(data.name, data.departmentId, excludeId)) {
    errors.name = 'A faculty member with this name is already listed in this department.';
  }

  // Linked items must exist (silently drop ones that were deleted meanwhile)
  data.courseIds = existingIds('course', 'course_id', data.courseIds);
  data.expertiseIds = existingIds('expertise_area', 'expertise_id', data.expertiseIds);
  data.interestIds = existingIds('professional_interest', 'interest_id', data.interestIds);

  return { valid: Object.keys(errors).length === 0, errors, data };
}

module.exports = { validate, EMAIL_RE, DESIGNATIONS, toIdList };
