const os = require('os');
const path = require('path');

process.env.NODE_ENV = 'test';
process.env.DB_FILE = ':memory:';
process.env.SESSION_SECRET = 'test-secret';
process.env.UPLOAD_DIR = path.join(os.tmpdir(), 'fd-test-uploads');
