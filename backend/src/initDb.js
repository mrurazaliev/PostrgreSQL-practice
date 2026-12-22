import { readFile } from 'node:fs/promises';
import { pool } from './db.js';
import logger from './logger.js';

const schemaFile = `${import.meta.dirname}/../sql/schema.sql`;

try {
  await pool.query(await readFile(schemaFile, 'utf8'));
  const { rows } = await pool.query('SELECT count(*)::int AS count FROM notes');
  logger.info(`Table "notes" is ready, ${rows[0].count} notes inside`);
} catch (err) {
  logger.error(err, 'Could not create the table. Check DATABASE_URL in .env');
  process.exitCode = 1;
} finally {
  await pool.end();
}
