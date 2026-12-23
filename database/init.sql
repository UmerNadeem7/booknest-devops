CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  author VARCHAR(100) NOT NULL,
  available BOOLEAN DEFAULT TRUE
);

INSERT INTO books (title, author) VALUES
  ('Clean Code', 'Robert Martin'),
  ('The Pragmatic Programmer', 'Andrew Hunt'),
  ('Introduction to Algorithms', 'Thomas Cormen');
