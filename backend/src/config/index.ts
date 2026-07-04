const dotenv = require('dotenv');

dotenv.config();

function loadConfig() {
  return {
    port: Number(process.env.PORT ?? 4000),
    databaseUrl: process.env.DATABASE_URL ?? '',
    jwtSecret: process.env.JWT_SECRET ?? 'change-me',
  };
}

module.exports = { loadConfig };
