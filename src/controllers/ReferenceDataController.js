'use strict';

const University = require('../models/University');
const Department = require('../models/Department');
const Course = require('../models/Course');
const ExpertiseArea = require('../models/ExpertiseArea');
const ProfessionalInterest = require('../models/ProfessionalInterest');
const { parseId } = require('./helpers');

/** The reference lists an admin maintains so faculty can be linked to them. */
const TYPES = {
  universities: { model: University, label: 'Universities', singular: 'university' },
  departments: { model: Department, label: 'Departments', singular: 'department' },
  courses: { model: Course, label: 'Courses', singular: 'course' },
  expertise: { model: ExpertiseArea, label: 'Expertise areas', singular: 'expertise area' },
  interests: { model: ProfessionalInterest, label: 'Professional interests', singular: 'interest' },
};

/** GET /admin/reference/:type? */
function index(req, res, next) {
  const type = req.params.type || 'universities';
  const def = TYPES[type];
  if (!def) return next();
  return res.render('admin/reference', {
    title: `${def.label} · Admin`,
    type,
    types: TYPES,
    def,
    items: def.model.findAllWithUsage(),
    universities: University.findAll(),
    error: null,
    value: '',
  });
}

/** POST /admin/reference/:type */
function create(req, res, next) {
  const def = TYPES[req.params.type];
  if (!def) return next();
  try {
    const item =
      req.params.type === 'departments'
        ? Department.create(Number.parseInt(req.body.universityId, 10), req.body.name)
        : def.model.create(req.body.name);
    req.session.flash = { type: 'success', message: `Added ${def.singular} “${item.name}”.` };
    return res.redirect(`/admin/reference/${req.params.type}`);
  } catch (err) {
    return res.status(422).render('admin/reference', {
      title: `${def.label} · Admin`,
      type: req.params.type,
      types: TYPES,
      def,
      items: def.model.findAllWithUsage(),
      universities: University.findAll(),
      error: err.message,
      value: req.body.name || '',
    });
  }
}

/** POST /admin/reference/:type/:id/delete */
function destroy(req, res, next) {
  const def = TYPES[req.params.type];
  const id = parseId(req.params.id);
  if (!def || !id) return next();
  try {
    const removed = def.model.delete(id);
    req.session.flash = removed
      ? { type: 'success', message: `The ${def.singular} was deleted.` }
      : { type: 'warning', message: `That ${def.singular} was already gone.` };
  } catch (err) {
    req.session.flash = { type: 'danger', message: err.message };
  }
  return res.redirect(`/admin/reference/${req.params.type}`);
}

module.exports = { index, create, destroy, TYPES };
