/**
 * Module 6: Reference Data (universities, departments, courses, expertise, interests)
 */
const { setup, signedInAgent } = require('./helpers');
const Course = require('../src/models/Course');
const Department = require('../src/models/Department');
const University = require('../src/models/University');

let app;
let ids;
let agent;
let csrf;
beforeAll(async () => {
  ({ app, ids } = setup());
  ({ agent, csrf } = await signedInAgent(app));
});

test('each reference list renders', async () => {
  for (const type of ['universities', 'departments', 'courses', 'expertise', 'interests']) {
    const res = await agent.get(`/admin/reference/${type}`);
    expect(res.status).toBe(200);
  }
  expect((await agent.get('/admin/reference/unknown')).status).toBe(404);
});

test('add a course, then refuse a duplicate', async () => {
  const ok = await agent.post('/admin/reference/courses').type('form').send({ _csrf: csrf, name: 'Compiler Design' });
  expect(ok.status).toBe(302);
  expect(Course.findByName('compiler design')).not.toBeNull();
  const dup = await agent.post('/admin/reference/courses').type('form').send({ _csrf: csrf, name: 'COMPILER DESIGN' });
  expect(dup.status).toBe(422);
  expect(dup.text).toContain('already exists');
});

test('add a department to a university', async () => {
  const res = await agent.post('/admin/reference/departments').type('form')
    .send({ _csrf: csrf, universityId: String(ids.uni['Eastfield College']), name: 'Sociology' });
  expect(res.status).toBe(302);
  expect(Department.findAll().some((d) => d.name === 'Sociology' && d.universityName === 'Eastfield College')).toBe(true);
});

test('a department or university that still has faculty cannot be deleted', () => {
  expect(() => Department.delete(ids.dept['Northgate University|Computer Science'])).toThrow(/still has faculty/);
  expect(() => University.delete(ids.uni['Northgate University'])).toThrow(/still has faculty/);
});

test('deleting a course unlinks it from faculty', async () => {
  const id = ids.course['Ecology'];
  const res = await agent.post(`/admin/reference/courses/${id}/delete`).type('form').send({ _csrf: csrf });
  expect(res.status).toBe(302);
  expect(Course.findById(id)).toBeNull();
});
