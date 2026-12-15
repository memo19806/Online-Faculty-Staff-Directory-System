/**
 * Module 3: Faculty Validation (US-8: required fields, email format, duplicates)
 */
const { setup, signedInAgent } = require('./helpers');
const { validate } = require('../src/validators/FacultyValidator');
const FacultyManager = require('../src/models/FacultyManager');

let app;
let ids;
beforeAll(() => { ({ app, ids } = setup()); });

const valid = () => ({
  name: 'Dr. New Person',
  designation: 'Lecturer',
  email: 'new.person@eastfield.example.edu',
  phoneNumber: '',
  departmentId: ids.dept['Eastfield College|History'],
});

test('accepts a complete, unique record and normalises it', () => {
  const r = validate({ ...valid(), name: '  Dr.  New   Person ', email: 'New.Person@Eastfield.example.edu' });
  expect(r.valid).toBe(true);
  expect(r.data.name).toBe('Dr. New Person');
  expect(r.data.email).toBe('new.person@eastfield.example.edu');
});

test.each([
  ['name', 'Enter the faculty member’s full name.'],
  ['designation', 'Enter a designation'],
  ['email', 'Enter an email address.'],
  ['departmentId', 'Choose the department'],
])('required field %s', (field, message) => {
  const r = validate({ ...valid(), [field]: '' });
  expect(r.valid).toBe(false);
  expect(r.errors[field]).toContain(message);
});

test.each(['plainaddress', 'no-at.example.edu', 'a@b', 'a b@c.edu', 'a@b.c', '@x.edu'])(
  'rejects invalid email %s', (email) => {
    const r = validate({ ...valid(), email });
    expect(r.errors.email).toMatch(/valid email/);
  }
);

test.each(['name@university.edu', 'first.last+tag@dept.uni.example.edu'])('accepts valid email %s', (email) => {
  expect(validate({ ...valid(), email }).errors.email).toBeUndefined();
});

test('phone must have 7 to 15 digits when given', () => {
  expect(validate({ ...valid(), phoneNumber: '123' }).errors.phoneNumber).toBeDefined();
  expect(validate({ ...valid(), phoneNumber: 'call me' }).errors.phoneNumber).toBeDefined();
  expect(validate({ ...valid(), phoneNumber: '+1 (555) 010-2030' }).errors.phoneNumber).toBeUndefined();
});

test('rejects a duplicate email (case-insensitive)', () => {
  const r = validate({ ...valid(), email: 'AMIRA.HADDAD@northgate.example.edu' });
  expect(r.errors.email).toContain('already uses this email');
});

test('rejects the same name twice in one department', () => {
  const r = validate({ ...valid(), name: 'dr. amira haddad', departmentId: ids.dept['Northgate University|Computer Science'] });
  expect(r.errors.name).toContain('already listed in this department');
});

test('the same name in a different department is allowed', () => {
  const r = validate({ ...valid(), name: 'Dr. Amira Haddad' });
  expect(r.errors.name).toBeUndefined();
});

test('updating a record does not flag itself as a duplicate', () => {
  const f = FacultyManager.search().results.find((x) => x.name === 'Dr. Amira Haddad');
  const r = validate(
    { name: f.name, designation: f.designation, email: f.email, departmentId: f.departmentId },
    { excludeId: f.facultyId }
  );
  expect(r.valid).toBe(true);
});

test('reports every problem at once (parallel checks join before saving)', () => {
  const r = validate({ name: '', designation: '', email: 'bad', departmentId: '' });
  expect(Object.keys(r.errors).sort()).toEqual(['departmentId', 'designation', 'email', 'name']);
});

test('an invalid form is not saved and errors are shown on the page', async () => {
  const { agent, csrf } = await signedInAgent(app);
  const before = FacultyManager.count();
  const res = await agent.post('/admin/faculty').field({ _csrf: csrf, name: '', designation: '', email: 'bad', departmentId: '' });
  expect(res.status).toBe(422);
  expect(res.text).toContain('Nothing was saved');
  expect(res.text).toContain('is-invalid');
  expect(FacultyManager.count()).toBe(before);
});
