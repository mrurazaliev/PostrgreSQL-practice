import { Router } from 'express';
import requireJson from '../middleware/requireJson.js';
import { pool } from '../db.js';
import { validateNote, parseId } from '../validate.js';

const router = Router();

const columns = 'id, title, body, done, created_at AS "createdAt", updated_at AS "updatedAt"';

const sorts = {
  newest: 'created_at DESC',
  oldest: 'created_at ASC',
  title: 'title ASC',
};

// GET /api/notes?q=milk&done=false&sort=newest&page=1&limit=10
router.get('/', async (req, res) => {
  const { q, done, sort = 'newest' } = req.query;
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);

  const where = [];
  const values = [];

  if (q) {
    values.push(`%${q}%`);
    where.push(`(title ILIKE $${values.length} OR body ILIKE $${values.length})`);
  }
  if (done === 'true' || done === 'false') {
    values.push(done === 'true');
    where.push(`done = $${values.length}`);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const orderSql = sorts[sort] ?? sorts.newest;

  const { rows: countRows } = await pool.query(
    `SELECT count(*)::int AS count FROM notes ${whereSql}`,
    values
  );

  const { rows } = await pool.query(
    `SELECT ${columns} FROM notes ${whereSql}
     ORDER BY ${orderSql}, id DESC
     LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
    [...values, limit, (page - 1) * limit]
  );

  res.json({ data: rows, totalCount: countRows[0].count, page, limit });
});


router.get('/:id', async (req, res) => {
  const id = parseId(req.params.id);
  const { rows } = await pool.query(`SELECT ${columns} FROM notes WHERE id = $1`, [id]);

  if (rows.length === 0) {
    return res.status(404).json({ message: 'Note not found' });
  }

  res.json(rows[0]);
});

router.post('/', requireJson, async (req, res) => {
  const { title, body = '', done = false } = validateNote(req.body);

  const { rows } = await pool.query(
    `INSERT INTO notes (title, body, done) VALUES ($1, $2, $3) RETURNING ${columns}`,
    [title, body, done]
  );

  res.status(201).json(rows[0]);
});

router.patch('/:id', requireJson, async (req, res) => {
  const id = parseId(req.params.id);
  const fields = validateNote(req.body, { partial: true });

  // { title: 'a', done: true } -> "title = $1, done = $2"
  const keys = Object.keys(fields);
  const setSql = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');

  const { rows } = await pool.query(
    `UPDATE notes SET ${setSql}, updated_at = now()
     WHERE id = $${keys.length + 1}
     RETURNING ${columns}`,
    [...Object.values(fields), id]
  );

  if (rows.length === 0) {
    return res.status(404).json({ message: 'Note not found' });
  }

  res.json(rows[0]);
});

router.delete('/:id', async (req, res) => {
  const id = parseId(req.params.id);
  const { rowCount } = await pool.query('DELETE FROM notes WHERE id = $1', [id]);

  if (rowCount === 0) {
    return res.status(404).json({ message: 'Note not found' });
  }

  res.status(204).end();
});

export default router;
