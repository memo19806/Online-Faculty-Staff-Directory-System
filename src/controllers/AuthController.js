'use strict';

const Admin = require('../models/Admin');

function safeNext(value) {
  return typeof value === 'string' && value.startsWith('/admin') && !value.startsWith('//') ? value : '/admin/faculty';
}

/** GET /admin/login */
function showLogin(req, res) {
  res.render('admin/login', {
    title: 'Admin sign in', username: '', error: null, next: safeNext(req.query.next), signedOut: req.query.signedout === '1',
  });
}

/** POST /admin/login — US-1 */
function login(req, res, next) {
  const { username = '', password = '' } = req.body;
  const target = safeNext(req.body.next);
  if (!username.trim() || !password) {
    return res.status(400).render('admin/login', {
      title: 'Admin sign in', username, next: target,
      error: 'Enter both your username and password.',
    });
  }
  const admin = Admin.authenticate(username, password);
  if (!admin) {
    return res.status(401).render('admin/login', {
      title: 'Admin sign in', username, next: target,
      error: 'That username and password do not match. Check them and try again.',
    });
  }
  // New session id on login prevents session fixation.
  return req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.admin = admin.toSession();
    req.session.flash = { type: 'success', message: `Signed in as ${admin.username}.` };
    return res.redirect(target);
  });
}

/** POST /admin/logout — US-2 */
function logout(req, res, next) {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('fd.sid');
    return res.redirect('/admin/login?signedout=1');
  });
}

module.exports = { showLogin, login, logout };
