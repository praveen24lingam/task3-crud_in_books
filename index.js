const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  { id: 1, title: 'Atomic Habits', author: 'James Clear' },
  { id: 2, title: 'The Alchemist', author: 'Paulo Coelho' }
];

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>📚 Book Library API</title>
      <link rel="icon" href="data:,📚">
      <style>
        body {
          background-color: #f0f4f8;
          font-family: 'Segoe UI', sans-serif;
          text-align: center;
          padding: 50px;
        }
        h1 {
          color: #2c3e50;
          font-size: 36px;
        }
        p {
          color: #34495e;
          font-size: 18px;
        }
        .box {
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          padding: 30px;
          display: inline-block;
          margin-top: 30px;
        }
        code {
          background: #eef;
          padding: 4px 8px;
          border-radius: 4px;
          font-family: monospace;
        }
      </style>
    </head>
    <body>
      <div class="box">
        <h1>📚 Welcome to the Book Library API</h1>
        <p>This is a simple REST API built with <strong>Node.js</strong> and <strong>Express</strong>.</p>
        <p>Use <code>/books</code> endpoint in <strong>Postman</strong> to perform CRUD operations.</p>
      </div>
    </body>
    </html>
  `);
});

app.get('/books', (req, res) => {
  res.json(books);
});

app.post('/books', (req, res) => {
  const { title, author } = req.body;
  const newBook = {
    id: books.length + 1,
    title,
    author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const { id } = req.params;
  const { title, author } = req.body;
  const book = books.find(b => b.id == id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  book.title = title;
  book.author = author;

  res.json(book);
});

app.delete('/books/:id', (req, res) => {
  const { id } = req.params;
  books = books.filter(b => b.id != id);
  res.status(204).send(); 
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
