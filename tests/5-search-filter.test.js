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
  expect(names({ name: 'aliraqi' })).toEqual(['Dr. Reem Aliraqi']);
  expect(names({ name: 'REEM' })).toEqual(['Dr. Reem Aliraqi']);
  expect(names({ name: 'Fa' })).toEqual(expect.arrayContaining(['Dr. Ahmed Fathy', 'Dr. Laila Farouk', 'Dr. Farida Hegazy']));
});

test('US-11: LIKE wildcards in the search box are treated literally', () => {
  expect(names({ name: '%' })).toEqual([]);
  expect(names({ name: '_' })).toEqual([]);
});

test('US-12: filter by university', () => {
  const r = FacultyManager.search(new SearchDetails({ university: ids.uni.ECU }));
  expect(r.total).toBe(6);
  expect(r.results.every((f) => f.universityName === 'Egyptian Chinese University (ECU)')).toBe(true);
});

test('US-13: filter by department', () => {
  expect(names({ department: ids.dept['ECU|Software Engineering'] }).sort())
    .toEqual(['Dr. Ahmed Fathy', 'Dr. Mona Saleh', 'Dr. Reem Aliraqi']);
});

test('US-14: filter by course taught', () => {
  expect(names({ course: ids.course['Machine Learning'] }).sort()).toEqual(['Dr. Nour Elhamy', 'Prof. Hesham Abdelrahman']);
});

test('US-15: filter by expertise', () => {
  expect(names({ expertise: ids.exp['Cybersecurity'] }).sort()).toEqual(['Dr. Mostafa Elsayed', 'Dr. Sherif Gaber', 'Dr. Youssef Ragheb']);
});

test('US-16: filter by professional interest', () => {
  expect(names({ interest: ids.int['Sustainability'] }).sort()).toEqual(['Dr. Amr Sabry', 'Dr. Karim Mansour', 'Prof. Mahmoud Ezzat']);
});

test('US-17: combine several criteria (AND)', () => {
  expect(names({ expertise: ids.exp['Cybersecurity'], university: ids.uni.AAST })).toEqual(['Dr. Youssef Ragheb']);
  expect(names({ name: 'mona', expertise: ids.exp['Software Architecture'], course: ids.course['Software Project Management'], interest: ids.int['Online Learning'] }))
    .toEqual(['Dr. Mona Saleh']);
});

test('US-17: combined filters work through the web page, with removable chips', async () => {
  const res = await request(app).get(`/directory?q=a&university=${ids.uni.ECU}&expertise=${ids.exp['Software Architecture']}`);
  expect(res.status).toBe(200);
  expect(res.text).toContain('Dr. Ahmed Fathy');
  expect(res.text).toContain('Dr. Mona Saleh');
  expect(res.text).not.toContain('Dr. Dina Kamal'); // Software Architecture, but Cairo University
  expect(res.text).toContain('Remove filter University: Egyptian Chinese University (ECU)');
  expect(res.text).toContain('Remove filter Expertise: Software Architecture');
});

test('US-18: a clear "No results found" message when nothing matches', async () => {
  const res = await request(app).get(`/directory?q=aliraqi&university=${ids.uni.AUC}`);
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
