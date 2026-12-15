'use strict';

const crypto = require('crypto');

/**
 * Minimal CSRF protection: one random token per session, rendered into
 * every form as `_csrf` and checked on every POST.
 * Multipart forms are checked after multer has parsed the body.
 */
function csrfToken(req, res, next) {
  if (!req.session.csrfToken) req.session.csrfToken = crypto.randomBytes(24).toString('hex');
  res.locals.csrfToken = req.session.csrfToken;
  next();
}

function verifyCsrf(req, res, next) {
  if (req.method !== 'POST') return next();
  const sent = (req.body && req.body._csrf) || req.get('x-csrf-token') || '';
  const expected = req.session.csrfToken || '';
  const ok =
    sent.length === expected.length &&
    expected.length > 0 &&
    crypto.timingSafeEqual(Buffer.from(sent), Buffer.from(expected));
  if (ok) return next();
  res.status(403);
  return res.render('errors/error', {
    title: 'Form expired',
    status: 403,
    message: 'This form expired or was sent from another page. Go back, reload, and try again.',
  });
}

module.exports = { csrfToken, verifyCsrf };
