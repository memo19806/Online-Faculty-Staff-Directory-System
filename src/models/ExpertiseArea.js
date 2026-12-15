'use strict';

const Lookup = require('./Lookup');

/** Area of expertise (ERD: expertise_area). */
class ExpertiseArea extends Lookup {
  static get table() { return 'expertise_area'; }
  static get idColumn() { return 'expertise_id'; }
  static get linkTable() { return 'faculty_expertise'; }
}

module.exports = ExpertiseArea;
