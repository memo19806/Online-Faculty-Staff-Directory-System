/**
 * Module 4: Directory Browsing (US-9 browse without login, US-10 public profile)
 */
const { setup, request } = require('./helpers');
const FacultyManager = require('../src/models/FacultyManager');
const User = require('../src/models/User');

let app;
beforeAll(() => { ({ app } = setup()); });

test('home redirects to the directory', async () => {
  const res = await request(app).get('/');
  expect(res.status).toBe(302);
  expect(res.headers.location).toBe('/directory');
});

test('US-9: anyone can browse the directory without logging in', async () => {
  const res = await request(app).get('/directory');
  expect(res.status).toBe(200);
  expect(res.text).toContain('Find a faculty member');
  expect(res.text).toContain(`All faculty <span class="count">${FacultyManager.count()}</span>`);
  expect(res.text).toContain('faculty-card');
});

test('US-9: results are paged, 12 per page', async () => {
  const p1 = await request(app).get('/directory');
  const p3 = await request(app).get('/directory?page=3');
  expect((p1.text.match(/class="card faculty-card/g) || []).length).toBe(12);
  expect((p3.text.match(/class="card faculty-card/g) || []).length).toBe(FacultyManager.count() - 24);
});

test('US-10: public profile shows contact, courses, expertise and interests', async () => {
  const f = FacultyManager.search().results.find((x) => x.name === 'Prof. Mahmoud Ezzat');
  const res = await request(app).get(`/directory/${f.facultyId}`);
  expect(res.status).toBe(200);
  for (const text of ['Prof. Mahmoud Ezzat', 'Professor', 'Electrical Engineering', 'Cairo University (CU)',
    'mahmoud.ezzat@cu.example.edu', 'Circuit Analysis', 'Power Systems', 'Sustainability']) {
    expect(res.text).toContain(text);
  }
});

test('US-10: an unknown or malformed profile id is a 404 page', async () => {
  expect((await request(app).get('/directory/99999')).status).toBe(404);
  expect((await request(app).get('/directory/abc')).status).toBe(404);
});

test('User model implements the class diagram operations', () => {
  const user = new User();
  expect(user.viewDirectory().total).toBe(FacultyManager.count());
  const first = user.viewDirectory({ limit: 1, offset: 0 }).results[0];
  expect(user.viewFacultyProfile(first.facultyId).name).toBe(first.name);
});

test('Dr. Reem Aliraqi is listed at ECU, Software Engineering, and suggested in the search box', async () => {
  const f = FacultyManager.search().results.find((x) => x.name === 'Dr. Reem Aliraqi');
  expect(f.designation).toBe('Teaching Assistant');
  expect(f.departmentName).toBe('Software Engineering');
  expect(f.universityName).toBe('Egyptian Chinese University (ECU)');
  const res = await request(app).get('/directory');
  expect(res.text).toContain('placeholder="Search by name, e.g. Reem Aliraqi"');
});

test('user-provided text is HTML-escaped', async () => {
  const res = await request(app).get('/directory?q=%3Cscript%3Ealert(1)%3C/script%3E');
  expect(res.text).not.toContain('<script>alert(1)</script>');
  expect(res.text).toContain('&lt;script&gt;');
});
