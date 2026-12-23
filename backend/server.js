const express = require('express');
const { Pool } = require('pg');

const app = express();
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'database',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'booknest',
  user: process.env.DB_USER || 'bookuser',
  password: process.env.DB_PASSWORD || 'bookpass123'
});

// Simple validation helper (also used in tests).
function validateBook(title, author) {
  if (!title || !author) return 'Title and author are required';
  if (title.trim().length < 2) return 'Title is too short';
  if (author.trim().length < 2) return 'Author is too short';
  return null;
}

app.get('/', (req, res) => res.json({ app: 'BookNest Backend' }));

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ backend: 'ok', database: 'connected' });
  } catch (e) {
    res.status(500).json({ backend: 'ok', database: 'not connected' });
  }
});

app.get('/api/books', async (req, res) => {
  const result = await pool.query('SELECT * FROM books ORDER BY id');
  res.json(result.rows);
});

app.post('/api/books', async (req, res) => {
  const { title, author } = req.body;
  const error = validateBook(title, author);
  if (error) return res.status(400).json({ error });
  const result = await pool.query(
    'INSERT INTO books (title, author) VALUES ($1, $2) RETURNING *',
    [title.trim(), author.trim()]
  );
  res.status(201).json(result.rows[0]);
});

app.delete('/api/books/:id', async (req, res) => {
  await pool.query('DELETE FROM books WHERE id = $1', [req.params.id]);
  res.json({ message: 'Book deleted' });
});

if (require.main === module) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log('BookNest backend running on port ' + port));
}

module.exports = { app, validateBook };
