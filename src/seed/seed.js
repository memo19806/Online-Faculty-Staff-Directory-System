'use strict';

/**
 * Fictional sample data. Every university, department and person here is
 * invented for demonstration; none refers to a real institution or person.
 */
const { getDb } = require('../config/database');
const Admin = require('../models/Admin');
const FacultyManager = require('../models/FacultyManager');

const UNIVERSITIES = {
  'Northgate University': ['Computer Science', 'Mathematics', 'Biology', 'English Literature'],
  'Riverside Institute of Technology': ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Physics'],
  'Eastfield College': ['Business Administration', 'Psychology', 'History', 'Mathematics'],
};

const COURSES = [
  'Introduction to Programming', 'Data Structures', 'Database Systems', 'Software Engineering',
  'Machine Learning', 'Computer Networks', 'Operating Systems', 'Calculus I', 'Linear Algebra',
  'Probability and Statistics', 'Cell Biology', 'Genetics', 'Ecology', 'Modern Poetry',
  'Academic Writing', 'Circuit Analysis', 'Signals and Systems', 'Thermodynamics', 'Fluid Mechanics',
  'Quantum Mechanics', 'Classical Mechanics', 'Principles of Marketing', 'Financial Accounting',
  'Organizational Behavior', 'Cognitive Psychology', 'Research Methods', 'World History',
  'History of the Middle East',
];

const EXPERTISE = [
  'Artificial Intelligence', 'Cybersecurity', 'Data Science', 'Human-Computer Interaction',
  'Software Architecture', 'Number Theory', 'Applied Statistics', 'Molecular Biology',
  'Environmental Science', 'Victorian Literature', 'Power Systems', 'Robotics', 'Renewable Energy',
  'Condensed Matter Physics', 'Entrepreneurship', 'Finance', 'Clinical Psychology',
  'Developmental Psychology', 'Medieval History', 'Embedded Systems',
];

const INTERESTS = [
  'Open Source', 'STEM Outreach', 'Ethics in Technology', 'Online Learning', 'Sustainability',
  'Industry Partnerships', 'Student Mentoring', 'Interdisciplinary Research', 'Public Policy',
  'Scientific Communication',
];

// [name, designation, university, department, phone, courses[], expertise[], interests[]]
const FACULTY = [
  ['Dr. Amira Haddad', 'Associate Professor', 'Northgate University', 'Computer Science', '+1 555 010 2101', ['Machine Learning', 'Data Structures'], ['Artificial Intelligence', 'Data Science'], ['Ethics in Technology', 'Student Mentoring']],
  ['Prof. Leon Okafor', 'Professor', 'Northgate University', 'Computer Science', '+1 555 010 2102', ['Software Engineering', 'Database Systems'], ['Software Architecture'], ['Open Source', 'Industry Partnerships']],
  ['Dr. Sana Rahimi', 'Lecturer', 'Northgate University', 'Computer Science', '+1 555 010 2103', ['Introduction to Programming', 'Computer Networks'], ['Cybersecurity'], ['STEM Outreach', 'Online Learning']],
  ['Dr. Marcus Lindqvist', 'Assistant Professor', 'Northgate University', 'Computer Science', '', ['Operating Systems'], ['Embedded Systems', 'Cybersecurity'], ['Open Source']],
  ['Prof. Elena Petrova', 'Professor', 'Northgate University', 'Mathematics', '+1 555 010 2201', ['Linear Algebra', 'Calculus I'], ['Number Theory'], ['Student Mentoring', 'Scientific Communication']],
  ['Dr. Kwame Mensah', 'Senior Lecturer', 'Northgate University', 'Mathematics', '+1 555 010 2202', ['Probability and Statistics'], ['Applied Statistics', 'Data Science'], ['Interdisciplinary Research']],
  ['Dr. Tomas Vega', 'Assistant Professor', 'Northgate University', 'Biology', '+1 555 010 2301', ['Genetics', 'Cell Biology'], ['Molecular Biology'], ['Scientific Communication']],
  ['Dr. Priya Raman', 'Associate Professor', 'Northgate University', 'Biology', '+1 555 010 2302', ['Ecology'], ['Environmental Science'], ['Sustainability', 'Public Policy']],
  ['Prof. Hugh Ashworth', 'Professor', 'Northgate University', 'English Literature', '+1 555 010 2401', ['Modern Poetry'], ['Victorian Literature'], ['Online Learning']],
  ['Dr. Ines Moreau', 'Lecturer', 'Northgate University', 'English Literature', '', ['Academic Writing', 'Modern Poetry'], ['Victorian Literature'], ['Student Mentoring']],
  ['Dr. Yuki Tanaka', 'Associate Professor', 'Riverside Institute of Technology', 'Computer Science', '+1 555 020 3101', ['Machine Learning', 'Software Engineering'], ['Artificial Intelligence', 'Robotics'], ['Industry Partnerships']],
  ['Dr. Omar Farouk', 'Assistant Professor', 'Riverside Institute of Technology', 'Computer Science', '+1 555 020 3102', ['Computer Networks', 'Operating Systems'], ['Cybersecurity'], ['Ethics in Technology', 'Open Source']],
  ['Dr. Grace Whitfield', 'Lecturer', 'Riverside Institute of Technology', 'Computer Science', '+1 555 020 3103', ['Introduction to Programming', 'Database Systems'], ['Human-Computer Interaction'], ['STEM Outreach']],
  ['Prof. Rajesh Iyer', 'Professor', 'Riverside Institute of Technology', 'Electrical Engineering', '+1 555 020 3201', ['Circuit Analysis', 'Signals and Systems'], ['Power Systems', 'Renewable Energy'], ['Sustainability', 'Industry Partnerships']],
  ['Dr. Fatima Zahra Benali', 'Associate Professor', 'Riverside Institute of Technology', 'Electrical Engineering', '+1 555 020 3202', ['Signals and Systems'], ['Embedded Systems'], ['STEM Outreach', 'Student Mentoring']],
  ['Dr. Lucas Brennan', 'Senior Lecturer', 'Riverside Institute of Technology', 'Mechanical Engineering', '+1 555 020 3301', ['Thermodynamics', 'Fluid Mechanics'], ['Renewable Energy'], ['Sustainability']],
  ['Dr. Mei Lin Chou', 'Assistant Professor', 'Riverside Institute of Technology', 'Mechanical Engineering', '', ['Fluid Mechanics'], ['Robotics'], ['Interdisciplinary Research']],
  ['Prof. Daniel Adeyemi', 'Professor', 'Riverside Institute of Technology', 'Physics', '+1 555 020 3401', ['Quantum Mechanics'], ['Condensed Matter Physics'], ['Scientific Communication']],
  ['Dr. Sofia Marchetti', 'Lecturer', 'Riverside Institute of Technology', 'Physics', '+1 555 020 3402', ['Classical Mechanics', 'Calculus I'], ['Condensed Matter Physics'], ['Online Learning', 'STEM Outreach']],
  ['Prof. Nadia Hussein', 'Professor', 'Eastfield College', 'Business Administration', '+1 555 030 4101', ['Principles of Marketing'], ['Entrepreneurship'], ['Industry Partnerships', 'Student Mentoring']],
  ['Dr. Victor Almeida', 'Associate Professor', 'Eastfield College', 'Business Administration', '+1 555 030 4102', ['Financial Accounting', 'Organizational Behavior'], ['Finance'], ['Public Policy']],
  ['Dr. Hannah Becker', 'Assistant Professor', 'Eastfield College', 'Psychology', '+1 555 030 4201', ['Cognitive Psychology', 'Research Methods'], ['Developmental Psychology'], ['Online Learning']],
  ['Dr. Samuel Osei', 'Senior Lecturer', 'Eastfield College', 'Psychology', '+1 555 030 4202', ['Research Methods'], ['Clinical Psychology', 'Applied Statistics'], ['Interdisciplinary Research', 'Public Policy']],
  ['Dr. Hana Kato', 'Senior Lecturer', 'Eastfield College', 'History', '+1 555 030 4301', ['World History'], ['Medieval History'], ['Scientific Communication']],
  ['Prof. Yusuf Demir', 'Professor', 'Eastfield College', 'History', '+1 555 030 4302', ['History of the Middle East', 'World History'], ['Medieval History'], ['Public Policy', 'Student Mentoring']],
  ['Dr. Laila Nasser', 'Lecturer', 'Eastfield College', 'Mathematics', '+1 555 030 4401', ['Calculus I', 'Probability and Statistics'], ['Applied Statistics'], ['STEM Outreach']],
  ['Dr. Arjun Mehta', 'Teaching Assistant', 'Eastfield College', 'Mathematics', '', ['Linear Algebra'], ['Data Science'], ['Online Learning']],
];

function emailFor(name, university) {
  const domain = {
    'Northgate University': 'northgate.example.edu',
    'Riverside Institute of Technology': 'riverside-tech.example.edu',
    'Eastfield College': 'eastfield.example.edu',
  }[university];
  const parts = name.replace(/^(Dr|Prof)\.\s+/, '').toLowerCase().split(/\s+/);
  return `${parts[0]}.${parts[parts.length - 1]}@${domain}`;
}

function seed({ withAdmin = true } = {}) {
  const db = getDb();
  const ids = { uni: {}, dept: {}, course: {}, exp: {}, int: {} };
  db.transaction(() => {
    for (const [uni, depts] of Object.entries(UNIVERSITIES)) {
      ids.uni[uni] = db.prepare('INSERT INTO university (name) VALUES (?)').run(uni).lastInsertRowid;
      for (const d of depts) {
        ids.dept[`${uni}|${d}`] = db.prepare('INSERT INTO department (university_id, name) VALUES (?, ?)').run(ids.uni[uni], d).lastInsertRowid;
      }
    }
    COURSES.forEach((c) => { ids.course[c] = db.prepare('INSERT INTO course (name) VALUES (?)').run(c).lastInsertRowid; });
    EXPERTISE.forEach((e) => { ids.exp[e] = db.prepare('INSERT INTO expertise_area (name) VALUES (?)').run(e).lastInsertRowid; });
    INTERESTS.forEach((i) => { ids.int[i] = db.prepare('INSERT INTO professional_interest (name) VALUES (?)').run(i).lastInsertRowid; });
  })();

  for (const [name, designation, uni, dept, phone, courses, expertise, interests] of FACULTY) {
    FacultyManager.add({
      name,
      designation,
      email: emailFor(name, uni),
      phoneNumber: phone,
      departmentId: ids.dept[`${uni}|${dept}`],
      courseIds: courses.map((c) => ids.course[c]),
      expertiseIds: expertise.map((e) => ids.exp[e]),
      interestIds: interests.map((i) => ids.int[i]),
    });
  }

  if (withAdmin) Admin.create(process.env.ADMIN_USERNAME || 'admin', process.env.ADMIN_PASSWORD || 'Admin@123');
  return ids;
}

/** Seed only a brand-new database. */
function seedIfEmpty() {
  const n = getDb().prepare('SELECT COUNT(*) AS n FROM university').get().n;
  if (n === 0) {
    seed();
    console.log('Seeded fictional sample data.');
  }
}

module.exports = { seed, seedIfEmpty, FACULTY };

if (require.main === module) {
  seedIfEmpty();
}
