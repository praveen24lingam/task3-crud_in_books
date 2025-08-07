# 📚 Book Library REST API

A simple REST API project to manage books using Node.js and Express.js — part of internship Task 3.

## 📁 Folder: `task3-crud_in_books`

## 🔧 Features

- 🟢 View all books (GET /books)
- 🟡 Add a new book (POST /books)
- 🟠 Update a book (PUT /books/:id)
- 🔴 Delete a book (DELETE /books/:id)
- 🎨 Custom homepage on `/` with HTML + CSS

## 🚀 How to Run

1. Clone the repo
2. Navigate to the folder
3. Run `npm install`
4. Run `npm start` or `node index.js`
5. Open in browser: [http://localhost:3000](http://localhost:3000)
6. Use Postman to test `/books` endpoints

## 🧪 Sample POST Body

```json
{
  "title": "Deep Work",
  "author": "Cal Newport"
}
