// Database connection (knex + PostgreSQL)
const knex = require('knex')({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 5432,
    ssl: { rejectUnauthorized: false }   // <-- the key addition for Neon
  }
});

// Connection check
knex.raw('SELECT NOW()')
  .then(result => console.log('Connected to Neon:', result.rows[0]))
  .catch(err => console.error('DB connection failed:', err.message));

module.exports = knex;
