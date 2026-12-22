import logger from '../logger.js';

// PostgreSQL error codes -> HTTP answers
const pgErrors = {
  '22P02': [400, 'Invalid input value'],
  '23502': [400, 'A required field is missing'],
  '23514': [400, 'Value breaks a database rule'],
  '28P01': [503, 'Database unavailable: wrong password in DATABASE_URL'],
  '3D000': [503, 'Database unavailable: database does not exist'],
  '42P01': [503, 'Table "notes" does not exist: run npm run db:init'],
  ECONNREFUSED: [503, 'Database unavailable: is PostgreSQL running?'],
};

export default function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }

  if (pgErrors[err.code]) {
    const [status, message] = pgErrors[err.code];
    if (status === 503) logger.error(err, message);
    return res.status(status).json({ message });
  }

  const status = err.status ?? 500;

  if (status === 500) {
    logger.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }

  res.status(status).json({ message: err.message });
}
