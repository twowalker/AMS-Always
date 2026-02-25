require('dotenv').config();
const path = require('path');

module.exports = {
  development: {
    client: 'pg',
    // Agar process.env.DATABASE_URL nahi mila, toh ye fallback use karega
    connection: process.env.DATABASE_URL || {
      host: '127.0.0.1',
      user: 'postgres',
      password: '12301230',
      database: 'always_db',
      port: 5432
    },
    migrations: {
      directory: path.join(__dirname, 'models', 'migrations')
    },
    seeds: {
      directory: path.join(__dirname, 'models', 'seeds')
    }
  },

  production: {
    client: 'pg',
    connection: process.env.DATABASE_URL,
    migrations: {
      directory: path.join(__dirname, 'models', 'migrations')
    }
  }
};