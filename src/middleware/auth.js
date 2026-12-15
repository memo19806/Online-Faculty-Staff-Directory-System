'use strict';

/** Only signed-in admins may continue; others go to the login page. */
function requireAdmin(req, res, next) {
  if (req.session && req.session.admin) return next();
  const back = req.method === 'GET' ? `?next=${encodeURIComponent(req.originalUrl)}` : '';
  req.session.flash = { type: 'warning', message: 'Please sign in to continue.' };
  return res.redirect(`/admin/login${back}`);
}

/** Signed-in admins skip the login page. */
function redirectIfAdmin(req, res, next) {
  if (req.session && req.session.admin) return res.redirect('/admin/faculty');
  return next();
}

module.exports = { requireAdmin, redirectIfAdmin };
