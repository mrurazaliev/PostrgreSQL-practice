import express from 'express';
import cors from 'cors';
import httpLogger from './middleware/httpLogger.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';
import notesRouter from './routes/notes.routes.js';
import { pool } from './db.js';

const app = express();

app.use(httpLogger);
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.get('/api/health', async (req, res) => {
  const { rows } = await pool.query('SELECT count(*)::int AS count FROM notes');
  res.json({ ok: true, notes: rows[0].count });
});

app.use('/api/notes', notesRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
