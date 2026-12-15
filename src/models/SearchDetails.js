'use strict';

/**
 * Search criteria (class diagram: name, university, department, course,
 * expertise, interest). Every field is optional and they all combine (US-17).
 * Filter fields hold numeric ids; name is free text.
 */
class SearchDetails {
  constructor({ name = '', university = null, department = null, course = null, expertise = null, interest = null } = {}) {
    this.name = String(name || '').trim().slice(0, 100);
    this.university = SearchDetails.toId(university);
    this.department = SearchDetails.toId(department);
    this.course = SearchDetails.toId(course);
    this.expertise = SearchDetails.toId(expertise);
    this.interest = SearchDetails.toId(interest);
  }

  static toId(value) {
    const n = Number.parseInt(value, 10);
    return Number.isInteger(n) && n > 0 ? n : null;
  }

  /** Build from an Express query string object (?q=&university=&...). */
  static fromQuery(query = {}) {
    return new SearchDetails({
      name: query.q,
      university: query.university,
      department: query.department,
      course: query.course,
      expertise: query.expertise,
      interest: query.interest,
    });
  }

  static get filterKeys() {
    return ['university', 'department', 'course', 'expertise', 'interest'];
  }

  isEmpty() {
    return !this.name && SearchDetails.filterKeys.every((k) => this[k] === null);
  }

  /** Number of criteria in use. */
  get activeCount() {
    return (this.name ? 1 : 0) + SearchDetails.filterKeys.filter((k) => this[k] !== null).length;
  }

  /** Query-string parameters, optionally with overrides (null removes a key). */
  toParams(overrides = {}) {
    const values = {
      q: this.name || null,
      university: this.university,
      department: this.department,
      course: this.course,
      expertise: this.expertise,
      interest: this.interest,
      ...overrides,
    };
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(values)) if (v !== null && v !== undefined && v !== '') params.set(k, v);
    return params;
  }

  toQueryString(overrides = {}) {
    const s = this.toParams(overrides).toString();
    return s ? `?${s}` : '';
  }
}

module.exports = SearchDetails;
