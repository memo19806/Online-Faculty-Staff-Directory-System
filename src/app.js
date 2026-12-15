'use strict';

const path = require('path');
const crypto = require('crypto');
const express = require('express');
const session = require('express-session');
const routes = require('./routes');
const { csrfToken } = require('./middleware/csrf');
const { removeUpload } = require('./middleware/upload');

/**
 * Express application (the MVC wiring):
 *   Model      → src/models      (University, Department, Faculty, Course, ...,
 *                                  Admin, User, SearchDetails, FacultyManager)
 *   View       → src/views       (EJS templates styled with Bootstrap 5)
 *   Controller → src/controllers (DirectoryController, AuthController,
 *                                  AdminController, ReferenceDataController)
 */
function createApp() {
  const app = express();
  const root = path.join(__dirname, '..');

  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, 'views'));
  app.disable('x-powered-by');

  app.use((req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'same-origin',
    });
    next();
  });

  app.use(express.static(path.join(root, 'public'), { maxAge: '1h' }));
  app.use('/vendor/bootstrap', express.static(path.join(root, 'node_modules', 'bootstrap', 'dist')));
  app.use('/vendor/bootstrap-icons', express.static(path.join(root, 'node_modules', 'bootstrap-icons', 'font')));
  app.use('/vendor/fonts', express.static(path.join(root, 'node_modules', '@fontsource-variable', 'source-sans-3', 'files')));

  app.use(express.urlencoded({ extended: true, limit: '100kb' }));
  app.use(
    session({
      name: 'fd.sid',
      secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
      resave: false,
      saveUninitialized: false,
      cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 1000 * 60 * 60 * 2 },
    })
  );
  // Create the session only when a page needs a CSRF token (forms) or flash.
  app.use((req, res, next) => {
    res.locals.admin = req.session.admin || null;
    res.locals.flash = req.session.flash || null;
    delete req.session.flash;
    res.locals.currentPath = req.path;
    next();
  });
  app.use(csrfToken);

  app.use(routes);

  // 404
  app.use((req, res) => {
    res.status(404).render('errors/error', {
      title: 'Page not found',
      status: 404,
      message: 'We couldn’t find that page or faculty member. It may have been removed.',
    });
  });

  // 500
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (req.file) removeUpload(`/uploads/${req.file.filename}`);
    if (process.env.NODE_ENV !== 'test') console.error(err);
    res.status(500).render('errors/error', {
      title: 'Something went wrong',
      status: 500,
      message: 'The server ran into a problem. Try again in a moment.',
    });
  });

  return app;
}

module.exports = createApp;
