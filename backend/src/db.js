import pg from 'pg';
import logger from './logger.js';

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  logger.error(err, 'Unexpected PostgreSQL error');
});
