'use strict';

const University = require('../models/University');
const Department = require('../models/Department');
const Course = require('../models/Course');
const ExpertiseArea = require('../models/ExpertiseArea');
const ProfessionalInterest = require('../models/ProfessionalInterest');

/** All option lists the filter bar and the faculty form need. */
function loadOptions() {
  return {
    universities: University.findAll(),
    departmentGroups: Department.groupedByUniversity(),
    departments: Department.findAll(),
    courses: Course.findAll(),
    expertiseAreas: ExpertiseArea.findAll(),
    interests: ProfessionalInterest.findAll(),
  };
}

/** Parse ?page= into a 1-based page number and compute limit/offset. */
function paging(query, perPage) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  return { page, perPage, limit: perPage, offset: (page - 1) * perPage };
}

function pageCount(total, perPage) {
  return Math.max(1, Math.ceil(total / perPage));
}

function parseId(value) {
  const n = Number.parseInt(value, 10);
  return Number.isInteger(n) && n > 0 && String(n) === String(value) ? n : null;
}

module.exports = { loadOptions, paging, pageCount, parseId };
