/**
 * Module 5: Search and Filtering (US-11..US-18)
 */
const { setup, request } = require('./helpers');
const FacultyManager = require('../src/models/FacultyManager');
const SearchDetails = require('../src/models/SearchDetails');

let app;
let ids;
beforeAll(() => { ({ app, ids } = setup()); });

const names = (details) => FacultyManager.search(new SearchDetails(details)).results.map((f) => f.name);

test('US-11: search by name, partial and case-insensitive', () => {
  expect(names({ name: 'haddad' })).toEqual(['Dr. Amira Haddad']);
  expect(names({ name: 'Han' })).toEqual(expect.arrayContaining(['Dr. Hana Kato', 'Dr. Hannah Becker']));
});

test('US-11: LIKE wildcards in the search box are treated literally', () => {
  expect(names({ name: '%' })).toEqual([]);
  expect(names({ name: '_' })).toEqual([]);
});

test('US-12: filter by university', () => {
  const r = FacultyManager.search(new SearchDetails({ university: ids.uni['Eastfield College'] }));
  expect(r.total).toBe(8);
  expect(r.results.every((f) => f.universityName === 'Eastfield College')).toBe(true);
});

test('US-13: filter by department', () => {
  expect(names({ department: ids.dept['Riverside Institute of Technology|Physics'] }).sort())
    .toEqual(['Dr. Sofia Marchetti', 'Prof. Daniel Adeyemi']);
});

test('US-14: filter by course taught', () => {
  expect(names({ course: ids.course['Machine Learning'] }).sort()).toEqual(['Dr. Amira Haddad', 'Dr. Yuki Tanaka']);
});

test('US-15: filter by expertise', () => {
  expect(names({ expertise: ids.exp['Cybersecurity'] }).sort()).toEqual(['Dr. Marcus Lindqvist', 'Dr. Omar Farouk', 'Dr. Sana Rahimi']);
});

test('US-16: filter by professional interest', () => {
  expect(names({ interest: ids.int['Sustainability'] }).sort()).toEqual(['Dr. Lucas Brennan', 'Dr. Priya Raman', 'Prof. Rajesh Iyer']);
});

test('US-17: combine several criteria (AND)', () => {
  expect(names({ expertise: ids.exp['Cybersecurity'], university: ids.uni['Northgate University'] }).sort())
    .toEqual(['Dr. Marcus Lindqvist', 'Dr. Sana Rahimi']);
  expect(names({ name: 'sana', expertise: ids.exp['Cybersecurity'], course: ids.course['Computer Networks'], interest: ids.int['STEM Outreach'] }))
    .toEqual(['Dr. Sana Rahimi']);
});

test('US-17: combined filters work through the web page, with removable chips', async () => {
  const res = await request(app).get(`/directory?q=a&university=${ids.uni['Northgate University']}&expertise=${ids.exp['Data Science']}`);
  expect(res.status).toBe(200);
  expect(res.text).toContain('Dr. Amira Haddad');
  expect(res.text).toContain('Dr. Kwame Mensah');
  expect(res.text).not.toContain('Dr. Arjun Mehta'); // Data Science, but Eastfield
  expect(res.text).toContain('Remove filter University: Northgate University');
  expect(res.text).toContain('Remove filter Expertise: Data Science');
});

test('US-18: a clear "No results found" message when nothing matches', async () => {
  const res = await request(app).get(`/directory?q=haddad&university=${ids.uni['Eastfield College']}`);
  expect(res.status).toBe(200);
  expect(res.text).toContain('No results found');
  expect(res.text).toContain('Show all faculty');
  expect(res.text).not.toContain('class="card faculty-card');
});

test('unknown filter ids are ignored instead of hiding everyone', async () => {
  const res = await request(app).get('/directory?expertise=99999');
  expect(res.text).not.toContain('No results found');
});

describe('SearchDetails', () => {
  test('parses a query string and ignores junk', () => {
    const d = SearchDetails.fromQuery({ q: '  Kato ', university: '2', department: 'x', course: '-1' });
    expect(d.name).toBe('Kato');
    expect(d.university).toBe(2);
    expect(d.department).toBeNull();
    expect(d.course).toBeNull();
    expect(d.activeCount).toBe(2);
    expect(new SearchDetails().isEmpty()).toBe(true);
  });

  test('builds query strings with overrides', () => {
    const d = new SearchDetails({ name: 'a b', university: 1, course: 3 });
    expect(d.toQueryString()).toBe('?q=a+b&university=1&course=3');
    expect(d.toQueryString({ university: null })).toBe('?q=a+b&course=3');
  });
});
