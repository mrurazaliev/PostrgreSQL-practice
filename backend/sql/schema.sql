CREATE TABLE IF NOT EXISTS notes (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title      TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  body       TEXT NOT NULL DEFAULT '',
  done       BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO notes (title, body, done)
SELECT * FROM (VALUES
  ('Learn SQL', 'SELECT, WHERE, ORDER BY, LIMIT', true),
  ('Learn Docker', 'images vs containers', false),
  ('Buy milk', '', false)
) AS seed(title, body, done)
WHERE NOT EXISTS (SELECT 1 FROM notes);
