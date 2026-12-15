'use strict';

const FacultyManager = require('../models/FacultyManager');
const SearchDetails = require('../models/SearchDetails');
const Faculty = require('../models/Faculty');
const { validate, DESIGNATIONS } = require('../validators/FacultyValidator');
const { removeUpload } = require('../middleware/upload');
const { loadOptions, paging, pageCount, parseId } = require('./helpers');

const PER_PAGE = 15;

/**
 * Admin faculty management (class diagram Admin: addFaculty, updateFaculty,
 * deleteFaculty, viewFacultyList, viewFacultyProfile). Login/logout live in
 * AuthController.
 */

function findOr404(req, next) {
  const id = parseId(req.params.id);
  const faculty = id && FacultyManager.getById(id);
  if (!faculty) next();
  return faculty;
}

function formLocals(extra) {
  return { ...loadOptions(), designations: DESIGNATIONS, errors: {}, ...extra };
}

/** Turn validated data back into a Faculty for re-rendering the form. */
function facultyFromData(data, base = {}) {
  return new Faculty({
    ...base,
    name: data.name,
    designation: data.designation,
    email: data.email,
    phoneNumber: data.phoneNumber,
    departmentId: data.departmentId,
    courses: data.courseIds.map((id) => ({ id })),
    expertise: data.expertiseIds.map((id) => ({ id })),
    interests: data.interestIds.map((id) => ({ id })),
  });
}

/** GET /admin/faculty — US-4 */
function list(req, res) {
  const details = SearchDetails.fromQuery(req.query);
  const pg = paging(req.query, PER_PAGE);
  const { results, total } = FacultyManager.search(details, pg);
  const pages = pageCount(total, PER_PAGE);
  res.render('admin/list', {
    title: 'Faculty records · Admin',
    results,
    total,
    allCount: FacultyManager.count(),
    details,
    page: Math.min(pg.page, pages),
    pages,
    pageUrl: (n) => `/admin/faculty${details.toQueryString({ page: n > 1 ? n : null })}`,
    ...loadOptions(),
  });
}

/** GET /admin/faculty/:id — US-5 */
function show(req, res, next) {
  const faculty = findOr404(req, next);
  if (!faculty) return undefined;
  return res.render('admin/show', { title: `${faculty.name} · Admin`, faculty });
}

/** GET /admin/faculty/new */
function newForm(req, res) {
  res.render('admin/form', formLocals({ title: 'Add faculty member · Admin', faculty: new Faculty(), mode: 'create' }));
}

/** POST /admin/faculty — US-3 + US-8 */
function create(req, res) {
  const { valid, errors, data } = validate(req.body);
  if (req.uploadError) errors.photo = req.uploadError;
  if (!valid || req.uploadError) {
    if (req.file) removeUpload(`/uploads/${req.file.filename}`);
    return res.status(422).render(
      'admin/form',
      formLocals({ title: 'Add faculty member · Admin', faculty: facultyFromData(data), mode: 'create', errors })
    );
  }
  if (req.file) data.photo = `/uploads/${req.file.filename}`;
  const faculty = FacultyManager.add(data);
  req.session.flash = { type: 'success', message: `${faculty.name} was added to the directory.` };
  return res.redirect(`/admin/faculty/${faculty.facultyId}`);
}

/** GET /admin/faculty/:id/edit */
function editForm(req, res, next) {
  const faculty = findOr404(req, next);
  if (!faculty) return undefined;
  return res.render('admin/form', formLocals({ title: `Edit ${faculty.name} · Admin`, faculty, mode: 'edit' }));
}

/** POST /admin/faculty/:id — US-6 + US-8 */
function update(req, res, next) {
  const current = findOr404(req, next);
  if (!current) {
    if (req.file) removeUpload(`/uploads/${req.file.filename}`);
    return undefined;
  }
  const { valid, errors, data } = validate(req.body, { excludeId: current.facultyId });
  if (req.uploadError) errors.photo = req.uploadError;
  if (!valid || req.uploadError) {
    if (req.file) removeUpload(`/uploads/${req.file.filename}`);
    return res.status(422).render(
      'admin/form',
      formLocals({
        title: `Edit ${current.name} · Admin`,
        faculty: facultyFromData(data, { facultyId: current.facultyId, photo: current.photo }),
        mode: 'edit',
        errors,
      })
    );
  }
  if (req.file) data.photo = `/uploads/${req.file.filename}`;
  const updated = FacultyManager.update(current.facultyId, data);
  if (current.photo && current.photo !== updated.photo) removeUpload(current.photo);
  req.session.flash = { type: 'success', message: `Changes to ${updated.name} were saved.` };
  return res.redirect(`/admin/faculty/${updated.facultyId}`);
}

/** GET /admin/faculty/:id/delete — confirmation page (works without JavaScript). */
function confirmDelete(req, res, next) {
  const faculty = findOr404(req, next);
  if (!faculty) return undefined;
  return res.render('admin/delete', { title: `Delete ${faculty.name} · Admin`, faculty });
}

/** POST /admin/faculty/:id/delete — US-7 */
function destroy(req, res, next) {
  const faculty = findOr404(req, next);
  if (!faculty) return undefined;
  if (req.body.confirm !== 'yes') {
    req.session.flash = { type: 'warning', message: 'Nothing was deleted. Confirm the deletion to remove a record.' };
    return res.redirect(`/admin/faculty/${faculty.facultyId}/delete`);
  }
  FacultyManager.delete(faculty.facultyId);
  removeUpload(faculty.photo);
  req.session.flash = { type: 'success', message: `${faculty.name} was removed from the directory.` };
  return res.redirect('/admin/faculty');
}

module.exports = { list, show, newForm, create, editForm, update, confirmDelete, destroy };
