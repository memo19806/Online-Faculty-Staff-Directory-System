/**
 * Module 2: Faculty Management (US-3 add, US-4 list, US-5 view, US-6 update, US-7 delete)
 */
const path = require('path');
const fs = require('fs');
const os = require('os');
const { setup, signedInAgent } = require('./helpers');
const FacultyManager = require('../src/models/FacultyManager');

let app;
let ids;
let agent;
let csrf;

beforeAll(async () => {
  ({ app, ids } = setup());
  ({ agent, csrf } = await signedInAgent(app));
});

function newFaculty(overrides = {}) {
  return {
    _csrf: csrf,
    name: 'Dr. Test Person',
    designation: 'Lecturer',
    email: 'test.person@northgate.example.edu',
    phoneNumber: '+1 555 010 9999',
    departmentId: String(ids.dept['Northgate University|Computer Science']),
    ...overrides,
  };
}

test('US-4: list shows all registered faculty with a count', async () => {
  const res = await agent.get('/admin/faculty');
  expect(res.status).toBe(200);
  expect(res.text).toContain(`<strong class="tnum">${FacultyManager.count()}</strong> faculty members`);
  expect(res.text).toContain('Dr. Amira Haddad');
});

test('US-3: add a faculty member with courses, expertise and interests', async () => {
  const before = FacultyManager.count();
  const res = await agent
    .post('/admin/faculty')
    .field(newFaculty())
    .field('courseIds', String(ids.course['Database Systems']))
    .field('courseIds', String(ids.course['Data Structures']))
    .field('expertiseIds', String(ids.exp['Data Science']))
    .field('interestIds', String(ids.int['Open Source']));
  expect(res.status).toBe(302);
  expect(FacultyManager.count()).toBe(before + 1);
  const id = Number(res.headers.location.split('/').pop());
  const saved = FacultyManager.getById(id);
  expect(saved.name).toBe('Dr. Test Person');
  expect(saved.courses.map((c) => c.name).sort()).toEqual(['Data Structures', 'Database Systems']);
  expect(saved.expertise.map((e) => e.name)).toEqual(['Data Science']);
  expect(saved.interests.map((i) => i.name)).toEqual(['Open Source']);
});

test('US-3: photo upload is stored and shown', async () => {
  const png = path.join(os.tmpdir(), 'fd-photo.png');
  // 1x1 transparent PNG
  fs.writeFileSync(png, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64'));
  const res = await agent.post('/admin/faculty')
    .field(newFaculty({ name: 'Dr. Photo Person', email: 'photo.person@northgate.example.edu' }))
    .attach('photo', png, { contentType: 'image/png' });
  expect(res.status).toBe(302);
  const saved = FacultyManager.getById(Number(res.headers.location.split('/').pop()));
  expect(saved.photo).toMatch(/^\/uploads\/[\w-]+\.png$/);
});

test('US-3: a non-image upload is rejected with a clear error', async () => {
  const res = await agent.post('/admin/faculty')
    .field(newFaculty({ name: 'Dr. Bad Upload', email: 'bad.upload@northgate.example.edu' }))
    .attach('photo', Buffer.from('not an image'), { filename: 'notes.txt', contentType: 'text/plain' });
  expect(res.status).toBe(422);
  expect(res.text).toContain('Photo must be a JPEG, PNG or WebP image.');
});

test('US-5: view the complete profile of a faculty member', async () => {
  const f = FacultyManager.search().results.find((x) => x.name === 'Dr. Amira Haddad');
  const res = await agent.get(`/admin/faculty/${f.facultyId}`);
  expect(res.status).toBe(200);
  expect(res.text).toContain('amira.haddad@northgate.example.edu');
  expect(res.text).toContain('Machine Learning');
  expect(res.text).toContain('Northgate University');
});

test('US-5: unknown id returns 404', async () => {
  const res = await agent.get('/admin/faculty/99999');
  expect(res.status).toBe(404);
});

test('US-6: update details and links', async () => {
  const f = FacultyManager.search().results.find((x) => x.name === 'Dr. Sana Rahimi');
  const edit = await agent.get(`/admin/faculty/${f.facultyId}/edit`);
  expect(edit.status).toBe(200);
  expect(edit.text).toContain('value="Dr. Sana Rahimi"');

  const res = await agent.post(`/admin/faculty/${f.facultyId}`)
    .field({
      _csrf: csrf,
      name: 'Dr. Sana Rahimi',
      designation: 'Senior Lecturer',
      email: f.email,
      phoneNumber: '',
      departmentId: String(f.departmentId),
    })
    .field('courseIds', String(ids.course['Machine Learning']));
  expect(res.status).toBe(302);
  const updated = FacultyManager.getById(f.facultyId);
  expect(updated.designation).toBe('Senior Lecturer');
  expect(updated.phoneNumber).toBe('');
  expect(updated.courses.map((c) => c.name)).toEqual(['Machine Learning']);
  expect(updated.expertise).toEqual([]);
});

test('US-7: delete asks for confirmation first', async () => {
  const f = FacultyManager.search().results.find((x) => x.name === 'Dr. Ines Moreau');
  const page = await agent.get(`/admin/faculty/${f.facultyId}/delete`);
  expect(page.status).toBe(200);
  expect(page.text).toContain('Yes, delete this faculty member');

  const unconfirmed = await agent.post(`/admin/faculty/${f.facultyId}/delete`).type('form').send({ _csrf: csrf });
  expect(unconfirmed.status).toBe(302);
  expect(FacultyManager.getById(f.facultyId)).not.toBeNull();
});

test('US-7: confirmed delete removes the record and its links', async () => {
  const f = FacultyManager.search().results.find((x) => x.name === 'Dr. Ines Moreau');
  const res = await agent.post(`/admin/faculty/${f.facultyId}/delete`).type('form').send({ _csrf: csrf, confirm: 'yes' });
  expect(res.status).toBe(302);
  expect(res.headers.location).toBe('/admin/faculty');
  expect(FacultyManager.getById(f.facultyId)).toBeNull();
  const { getDb } = require('../src/config/database');
  expect(getDb().prepare('SELECT COUNT(*) n FROM faculty_course WHERE faculty_id = ?').get(f.facultyId).n).toBe(0);
});
