'use strict';

const Lookup = require('./Lookup');

/** Professional interest (ERD: professional_interest). */
class ProfessionalInterest extends Lookup {
  static get table() { return 'professional_interest'; }
  static get idColumn() { return 'interest_id'; }
  static get linkTable() { return 'faculty_interest'; }
}

module.exports = ProfessionalInterest;
