'use strict';

const User = require('../models/User');
const SearchDetails = require('../models/SearchDetails');
const { loadOptions, paging, pageCount, parseId } = require('./helpers');

const PER_PAGE = 12;
const visitor = new User();

/** Describe each active filter as a removable chip: { label, value, removeUrl }. */
function activeFilters(details, options) {
  const chips = [];
  const find = (list, id, key = 'id') => list.find((x) => x[key] === id);
  if (details.name) chips.push({ label: 'Name', value: `“${details.name}”`, removeUrl: `/directory${details.toQueryString({ q: null })}` });
  const add = (key, label, item) => {
    if (details[key] && item) chips.push({ label, value: item.name, removeUrl: `/directory${details.toQueryString({ [key]: null })}` });
  };
  add('university', 'University', find(options.universities, details.university, 'universityId'));
  add('department', 'Department', find(options.departments, details.department, 'departmentId'));
  add('course', 'Course', find(options.courses, details.course));
  add('expertise', 'Expertise', find(options.expertiseAreas, details.expertise));
  add('interest', 'Interest', find(options.interests, details.interest));
  return chips;
}

/** Ignore filter ids that point at nothing (stale or hand-edited links). */
function dropUnknownFilters(details, options) {
  const known = {
    university: options.universities.map((u) => u.universityId),
    department: options.departments.map((d) => d.departmentId),
    course: options.courses.map((c) => c.id),
    expertise: options.expertiseAreas.map((e) => e.id),
    interest: options.interests.map((i) => i.id),
  };
  for (const [key, ids] of Object.entries(known)) if (details[key] && !ids.includes(details[key])) details[key] = null;
}

/**
 * GET /directory — browse (US-9) and search/filter (US-11..17).
 * Shows a clear "No results found" state when nothing matches (US-18).
 */
function index(req, res) {
  const details = SearchDetails.fromQuery(req.query);
  const options = loadOptions();
  dropUnknownFilters(details, options);
  const pg = paging(req.query, PER_PAGE);
  const { results, total } = details.isEmpty()
    ? visitor.viewDirectory(pg)
    : visitor.searchFaculty(details, pg);
  const pages = pageCount(total, PER_PAGE);

  res.render('directory/index', {
    title: details.isEmpty() ? 'Faculty Directory' : 'Search results · Faculty Directory',
    details,
    results,
    total,
    page: Math.min(pg.page, pages),
    pages,
    chips: activeFilters(details, options),
    pageUrl: (n) => `/directory${details.toQueryString({ page: n > 1 ? n : null })}`,
    ...options,
  });
}

/** GET /directory/:id — public profile (US-10). */
function profile(req, res, next) {
  const id = parseId(req.params.id);
  const faculty = id && visitor.viewFacultyProfile(id);
  if (!faculty) return next();
  return res.render('directory/profile', {
    title: `${faculty.name} · Faculty Directory`,
    faculty,
    back: typeof req.query.back === 'string' && req.query.back.startsWith('?') ? `/directory${req.query.back}` : '/directory',
  });
}

module.exports = { index, profile, activeFilters };
