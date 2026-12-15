const request = require('supertest');
const createApp = require('../src/app');
const { getDb } = require('../src/config/database');
const { seed } = require('../src/seed/seed');

/** Fresh in-memory database with the fictional sample data and an app. */
function setup() {
  getDb();
  const ids = seed();
  const app = createApp();
  return { app, ids };
}

function csrfFrom(html) {
  const m = html.match(/name="_csrf" value="([^"]+)"/);
  return m ? m[1] : null;
}

/** A supertest agent that is signed in as the seeded admin. Returns { agent, csrf }. */
async function signedInAgent(app) {
  const agent = request.agent(app);
  const page = await agent.get('/admin/login');
  const res = await agent
    .post('/admin/login')
    .type('form')
    .send({ _csrf: csrfFrom(page.text), username: 'admin', password: 'Admin@123', next: '/admin/faculty' });
  if (res.status !== 302) throw new Error(`login failed: ${res.status}`);
  const after = await agent.get('/admin/faculty/new');
  return { agent, csrf: csrfFrom(after.text) };
}

module.exports = { setup, csrfFrom, signedInAgent, request };
