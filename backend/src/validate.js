import { httpError } from './httpError.js';

export function validateNote(body = {}, { partial = false } = {}) {
  const out = {};
  const has = (key) => body[key] !== undefined;
  const need = (key) => {
    if (!partial && !has(key)) throw httpError(400, `${key} is required`);
    return has(key);
  };

  if (need('title')) {
    if (typeof body.title !== 'string' || !body.title.trim()) throw httpError(400, 'title must be a non-empty string');
    if (body.title.trim().length > 120) throw httpError(400, 'title must be 120 characters or less');
    out.title = body.title.trim();
  }
  if (has('body')) {
    if (typeof body.body !== 'string') throw httpError(400, 'body must be a string');
    out.body = body.body.trim();
  }
  if (has('done')) {
    if (typeof body.done !== 'boolean') throw httpError(400, 'done must be true or false');
    out.done = body.done;
  }
  if (partial && Object.keys(out).length === 0) throw httpError(400, 'Send at least one field to update');
  return out;
}

export function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw httpError(400, 'id must be a positive integer');
  return id;
}
