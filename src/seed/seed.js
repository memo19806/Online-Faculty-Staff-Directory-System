'use strict';

/**
 * Demo data for the course presentation.
 * The universities are real Egyptian universities. Dr. Reem Aliraqi is listed
 * as given by the project team; every other faculty member is an invented
 * sample entry. Emails use example.edu domains, and no phone numbers are seeded.
 */
const { getDb } = require('../config/database');
const Admin = require('../models/Admin');
const FacultyManager = require('../models/FacultyManager');

// code → [full name, email domain, departments]
const UNIVERSITIES = {
  ECU: ['Egyptian Chinese University (ECU)', 'ecu.example.edu', ['Software Engineering', 'Computer Science', 'Mechatronics Engineering', 'Business Administration']],
  AUC: ['The American University in Cairo (AUC)', 'auc.example.edu', ['Computer Science and Engineering', 'Psychology', 'History']],
  BUC: ['Badr University in Cairo (BUC)', 'buc.example.edu', ['Computer Science', 'Electrical Engineering', 'Business Administration']],
  CU: ['Cairo University (CU)', 'cu.example.edu', ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Physics']],
  ASU: ['Ain Shams University (ASU)', 'asu.example.edu', ['Computer Science', 'Mathematics', 'English Literature', 'Psychology']],
  AAST: ['Arab Academy for Science, Technology & Maritime Transport (AAST)', 'aast.example.edu', ['Computer Engineering', 'Electrical Engineering', 'Mechanical Engineering', 'Business Administration']],
};

const COURSES = [
  'Introduction to Programming', 'Data Structures', 'Database Systems', 'Software Engineering',
  'Software Testing', 'Software Requirements Engineering', 'Software Project Management',
  'Machine Learning', 'Computer Networks', 'Operating Systems', 'Calculus I', 'Linear Algebra',
  'Probability and Statistics', 'Ecology', 'Modern Poetry', 'Academic Writing', 'Circuit Analysis',
  'Signals and Systems', 'Thermodynamics', 'Fluid Mechanics', 'Quantum Mechanics', 'Classical Mechanics',
  'Principles of Marketing', 'Financial Accounting', 'Organizational Behavior', 'Cognitive Psychology',
  'Research Methods', 'History of the Middle East',
];

const EXPERTISE = [
  'Artificial Intelligence', 'Cybersecurity', 'Data Science', 'Human-Computer Interaction',
  'Software Architecture', 'Number Theory', 'Applied Statistics', 'Victorian Literature', 'Power Systems',
  'Robotics', 'Renewable Energy', 'Condensed Matter Physics', 'Entrepreneurship', 'Finance',
  'Clinical Psychology', 'Developmental Psychology', 'Medieval History', 'Embedded Systems',
];

const INTERESTS = [
  'Open Source', 'STEM Outreach', 'Ethics in Technology', 'Online Learning', 'Sustainability',
  'Industry Partnerships', 'Student Mentoring', 'Interdisciplinary Research', 'Public Policy',
  'Scientific Communication',
];

// [name, designation, university code, department, courses[], expertise[], interests[], email?]
const FACULTY = [
  ['Dr. Reem Aliraqi', 'Teaching Assistant', 'ECU', 'Software Engineering', [], [], []],
  ['Dr. Ahmed Fathy', 'Associate Professor', 'ECU', 'Software Engineering', ['Software Engineering', 'Software Testing'], ['Software Architecture'], ['Industry Partnerships', 'Student Mentoring']],
  ['Dr. Mona Saleh', 'Lecturer', 'ECU', 'Software Engineering', ['Software Requirements Engineering', 'Software Project Management'], ['Software Architecture', 'Human-Computer Interaction'], ['Online Learning']],
  ['Prof. Hossam Eldin Nabil', 'Professor', 'ECU', 'Computer Science', ['Data Structures', 'Database Systems'], ['Data Science'], ['Interdisciplinary Research']],
  ['Dr. Karim Mansour', 'Assistant Professor', 'ECU', 'Mechatronics Engineering', ['Thermodynamics'], ['Robotics', 'Embedded Systems'], ['Sustainability', 'STEM Outreach']],
  ['Dr. Yasmine Adel', 'Lecturer', 'ECU', 'Business Administration', ['Principles of Marketing'], ['Entrepreneurship'], ['Industry Partnerships']],
  ['Dr. Nour Elhamy', 'Associate Professor', 'AUC', 'Computer Science and Engineering', ['Machine Learning', 'Introduction to Programming'], ['Artificial Intelligence', 'Data Science'], ['Ethics in Technology']],
  ['Dr. Sherif Gaber', 'Assistant Professor', 'AUC', 'Computer Science and Engineering', ['Computer Networks', 'Operating Systems'], ['Cybersecurity'], ['Open Source']],
  ['Dr. Laila Farouk', 'Associate Professor', 'AUC', 'Psychology', ['Cognitive Psychology', 'Research Methods'], ['Developmental Psychology'], ['Public Policy']],
  ['Prof. Tarek Zaki', 'Professor', 'AUC', 'History', ['History of the Middle East'], ['Medieval History'], ['Scientific Communication']],
  ['Dr. Mai Hassan', 'Lecturer', 'BUC', 'Computer Science', ['Introduction to Programming', 'Software Engineering'], ['Human-Computer Interaction'], ['STEM Outreach', 'Student Mentoring']],
  ['Dr. Omar Shawky', 'Assistant Professor', 'BUC', 'Electrical Engineering', ['Circuit Analysis'], ['Power Systems'], ['Industry Partnerships']],
  ['Prof. Rania Mostafa', 'Professor', 'BUC', 'Business Administration', ['Financial Accounting', 'Organizational Behavior'], ['Finance'], ['Public Policy']],
  ['Prof. Hesham Abdelrahman', 'Professor', 'CU', 'Computer Science', ['Machine Learning', 'Database Systems'], ['Artificial Intelligence'], ['Interdisciplinary Research', 'Student Mentoring']],
  ['Dr. Dina Kamal', 'Associate Professor', 'CU', 'Computer Science', ['Software Engineering', 'Data Structures'], ['Software Architecture'], ['Open Source']],
  ['Prof. Mahmoud Ezzat', 'Professor', 'CU', 'Electrical Engineering', ['Circuit Analysis', 'Signals and Systems'], ['Power Systems', 'Renewable Energy'], ['Sustainability', 'Industry Partnerships']],
  ['Dr. Amr Sabry', 'Assistant Professor', 'CU', 'Mechanical Engineering', ['Fluid Mechanics', 'Thermodynamics'], ['Renewable Energy'], ['Sustainability']],
  ['Dr. Hoda Ragab', 'Associate Professor', 'CU', 'Physics', ['Quantum Mechanics', 'Classical Mechanics'], ['Condensed Matter Physics'], ['Scientific Communication']],
  ['Dr. Mostafa Elsayed', 'Associate Professor', 'ASU', 'Computer Science', ['Computer Networks'], ['Cybersecurity'], ['Ethics in Technology']],
  ['Eng. Salma Youssef', 'Teaching Assistant', 'ASU', 'Computer Science', ['Introduction to Programming'], ['Data Science'], ['Online Learning']],
  ['Prof. Samir Hamdy', 'Professor', 'ASU', 'Mathematics', ['Linear Algebra', 'Calculus I'], ['Number Theory'], ['Student Mentoring']],
  ['Dr. Nadia Fawzy', 'Lecturer', 'ASU', 'English Literature', ['Academic Writing', 'Modern Poetry'], ['Victorian Literature'], ['Online Learning']],
  ['Dr. Heba Lotfy', 'Assistant Professor', 'ASU', 'Psychology', ['Research Methods'], ['Clinical Psychology', 'Applied Statistics'], ['Public Policy']],
  ['Dr. Youssef Ragheb', 'Associate Professor', 'AAST', 'Computer Engineering', ['Operating Systems', 'Computer Networks'], ['Cybersecurity', 'Embedded Systems'], ['Industry Partnerships']],
  ['Dr. Aya Soliman', 'Assistant Professor', 'AAST', 'Computer Engineering', ['Data Structures'], ['Artificial Intelligence', 'Robotics'], ['STEM Outreach']],
  ['Prof. Adel Shoukry', 'Professor', 'AAST', 'Electrical Engineering', ['Signals and Systems'], ['Power Systems'], ['Scientific Communication']],
  ['Dr. Ibrahim Nassar', 'Lecturer', 'AAST', 'Mechanical Engineering', ['Fluid Mechanics'], ['Robotics'], ['Interdisciplinary Research']],
  ['Dr. Farida Hegazy', 'Assistant Professor', 'AAST', 'Business Administration', ['Principles of Marketing', 'Probability and Statistics'], ['Entrepreneurship', 'Finance'], ['Industry Partnerships']],
];

function emailFor(name, code) {
  const parts = name.replace(/^(Dr|Prof|Eng)\.\s+/, '').toLowerCase().split(/\s+/);
  return `${parts[0]}.${parts[parts.length - 1]}@${UNIVERSITIES[code][1]}`;
}

function seed({ withAdmin = true } = {}) {
  const db = getDb();
  const ids = { uni: {}, dept: {}, course: {}, exp: {}, int: {} };
  db.transaction(() => {
    for (const [code, [uniName, , depts]] of Object.entries(UNIVERSITIES)) {
      ids.uni[code] = db.prepare('INSERT INTO university (name) VALUES (?)').run(uniName).lastInsertRowid;
      for (const d of depts) {
        ids.dept[`${code}|${d}`] = db.prepare('INSERT INTO department (university_id, name) VALUES (?, ?)').run(ids.uni[code], d).lastInsertRowid;
      }
    }
    COURSES.forEach((c) => { ids.course[c] = db.prepare('INSERT INTO course (name) VALUES (?)').run(c).lastInsertRowid; });
    EXPERTISE.forEach((e) => { ids.exp[e] = db.prepare('INSERT INTO expertise_area (name) VALUES (?)').run(e).lastInsertRowid; });
    INTERESTS.forEach((i) => { ids.int[i] = db.prepare('INSERT INTO professional_interest (name) VALUES (?)').run(i).lastInsertRowid; });
  })();

  for (const [name, designation, code, dept, courses, expertise, interests] of FACULTY) {
    FacultyManager.add({
      name,
      designation,
      email: emailFor(name, code),
      phoneNumber: '',
      departmentId: ids.dept[`${code}|${dept}`],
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
    console.log('Seeded demo data.');
  }
}

module.exports = { seed, seedIfEmpty, FACULTY, UNIVERSITIES };

if (require.main === module) {
  seedIfEmpty();
}
