'use strict';

const createApp = require('./src/app');
const { getDb } = require('./src/config/database');
const { seedIfEmpty } = require('./src/seed/seed');

getDb();
seedIfEmpty();

const port = Number(process.env.PORT) || 3000;
createApp().listen(port, () => {
  console.log(`Faculty Directory running at http://localhost:${port}`);
  console.log('Admin sign in: http://localhost:%d/admin/login  (username: admin, password: Admin@123)', port);
});
