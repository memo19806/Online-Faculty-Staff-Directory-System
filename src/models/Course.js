'use strict';

const Lookup = require('./Lookup');

/** Course (class diagram: courseId, courseName). */
class Course extends Lookup {
  static get table() { return 'course'; }
  static get idColumn() { return 'course_id'; }
  static get linkTable() { return 'faculty_course'; }

  get courseId() { return this.id; }
  get courseName() { return this.name; }
}

module.exports = Course;
