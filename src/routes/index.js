'use strict';

const express = require('express');
const DirectoryController = require('../controllers/DirectoryController');
const AuthController = require('../controllers/AuthController');
const AdminController = require('../controllers/AdminController');
const ReferenceDataController = require('../controllers/ReferenceDataController');
const { requireAdmin, redirectIfAdmin } = require('../middleware/auth');
const { verifyCsrf } = require('../middleware/csrf');
const { handlePhoto } = require('../middleware/upload');

const router = express.Router();

// ── User module: browse, profile, search & filter (no login) ──
router.get('/', (req, res) => res.redirect('/directory'));
router.get('/directory', DirectoryController.index);
router.get('/directory/:id', DirectoryController.profile);

// ── Authentication module ──
router.get('/admin', (req, res) => res.redirect('/admin/faculty'));
router.get('/admin/login', redirectIfAdmin, AuthController.showLogin);
router.post('/admin/login', verifyCsrf, AuthController.login);
router.post('/admin/logout', verifyCsrf, AuthController.logout);

// ── Faculty management module (admin only) ──
router.get('/admin/faculty', requireAdmin, AdminController.list);
router.get('/admin/faculty/new', requireAdmin, AdminController.newForm);
router.post('/admin/faculty', requireAdmin, handlePhoto, verifyCsrf, AdminController.create);
router.get('/admin/faculty/:id', requireAdmin, AdminController.show);
router.get('/admin/faculty/:id/edit', requireAdmin, AdminController.editForm);
router.post('/admin/faculty/:id', requireAdmin, handlePhoto, verifyCsrf, AdminController.update);
router.get('/admin/faculty/:id/delete', requireAdmin, AdminController.confirmDelete);
router.post('/admin/faculty/:id/delete', requireAdmin, verifyCsrf, AdminController.destroy);

// ── Reference data module (admin only) ──
router.get('/admin/reference', requireAdmin, ReferenceDataController.index);
router.get('/admin/reference/:type', requireAdmin, ReferenceDataController.index);
router.post('/admin/reference/:type', requireAdmin, verifyCsrf, ReferenceDataController.create);
router.post('/admin/reference/:type/:id/delete', requireAdmin, verifyCsrf, ReferenceDataController.destroy);

module.exports = router;
