/**
 * Module 1: Admin Authentication (US-1 login, US-2 logout)
 */
const { setup, csrfFrom, signedInAgent, request } = require('./helpers');
const Admin = require('../src/models/Admin');

let app;
beforeAll(() => { ({ app } = setup()); });

describe('Admin model', () => {
  test('stores a bcrypt hash, never the plain password', () => {
    const admin = Admin.findByUsername('admin');
    expect(admin.passwordHash).not.toBe('Admin@123');
    expect(admin.passwordHash).toMatch(/^\$2[aby]\$/);
  });

  test('authenticate accepts the right password and rejects others', () => {
    expect(Admin.authenticate('admin', 'Admin@123')).toBeInstanceOf(Admin);
    expect(Admin.authenticate('admin', 'wrong')).toBeNull();
    expect(Admin.authenticate('nobody', 'Admin@123')).toBeNull();
  });
});

describe('Login and logout', () => {
  test('login page renders a form with a CSRF token', async () => {
    const res = await request(app).get('/admin/login');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Admin sign in');
    expect(csrfFrom(res.text)).toBeTruthy();
  });

  test('wrong password shows an error and does not sign in', async () => {
    const agent = request.agent(app);
    const page = await agent.get('/admin/login');
    const res = await agent.post('/admin/login').type('form')
      .send({ _csrf: csrfFrom(page.text), username: 'admin', password: 'nope' });
    expect(res.status).toBe(401);
    expect(res.text).toContain('do not match');
    const blocked = await agent.get('/admin/faculty');
    expect(blocked.status).toBe(302);
    expect(blocked.headers.location).toMatch(/^\/admin\/login/);
  });

  test('empty fields are rejected', async () => {
    const agent = request.agent(app);
    const page = await agent.get('/admin/login');
    const res = await agent.post('/admin/login').type('form').send({ _csrf: csrfFrom(page.text), username: '', password: '' });
    expect(res.status).toBe(400);
    expect(res.text).toContain('Enter both your username and password');
  });

  test('login without a CSRF token is refused', async () => {
    const res = await request(app).post('/admin/login').type('form').send({ username: 'admin', password: 'Admin@123' });
    expect(res.status).toBe(403);
  });

  test('correct credentials sign in and open the admin area', async () => {
    const { agent } = await signedInAgent(app);
    const res = await agent.get('/admin/faculty');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Faculty records');
  });

  test('admin pages redirect to login when signed out', async () => {
    for (const url of ['/admin/faculty', '/admin/faculty/new', '/admin/faculty/1/edit', '/admin/reference']) {
      const res = await request(app).get(url);
      expect(res.status).toBe(302);
      expect(res.headers.location).toMatch(/^\/admin\/login/);
    }
  });

  test('logout ends the session', async () => {
    const { agent, csrf } = await signedInAgent(app);
    const out = await agent.post('/admin/logout').type('form').send({ _csrf: csrf });
    expect(out.status).toBe(302);
    expect(out.headers.location).toContain('/admin/login');
    const res = await agent.get('/admin/faculty');
    expect(res.status).toBe(302);
  });
});
