'use strict';

const FacultyManager = require('./FacultyManager');
const SearchDetails = require('./SearchDetails');

/**
 * Public visitor (class diagram: viewDirectory, viewFacultyProfile, searchFaculty).
 * No account or login is needed (US-9). DirectoryController calls these.
 */
class User {
  /** Whole directory, paged. */
  viewDirectory(page = { limit: null, offset: 0 }) {
    return FacultyManager.search(new SearchDetails(), page);
  }

  viewFacultyProfile(facultyId) {
    return FacultyManager.getById(facultyId);
  }

  /** @param {SearchDetails} details */
  searchFaculty(details, page = { limit: null, offset: 0 }) {
    return FacultyManager.search(details, page);
  }
}

module.exports = User;
