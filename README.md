# Dummy Library API

A minimal Express.js project exposing 4 dummy CRUD endpoints for managing books in a library. Data is held in memory, so the store resets each time the server restarts.

## Project structure

```
.
├── index.js                      # App entry point (Express setup)
├── routes/
│   └── books.js                  # Maps HTTP routes to controller handlers
├── controllers/
│   └── booksController.js        # CRUD logic
├── data/
│   └── books.js                  # In-memory book store + seed data
├── package.json
└── README.md
```

## Getting started

```bash
npm install
npm start
```

The server starts on `http://localhost:3000` by default. Set a `PORT` env var to override.

For auto-restart during development:

```bash
npm run dev
```

## Endpoints

| Method | Path           | Description           |
| ------ | -------------- | --------------------- |
| GET    | `/books`       | List all books        |
| POST   | `/books`       | Add a new book        |
| PUT    | `/books/:id`   | Update a book by id   |
| DELETE | `/books/:id`   | Delete a book by id   |

### Book shape

```json
{
  "id": 1,
  "title": "The Pragmatic Programmer",
  "author": "Andy Hunt & Dave Thomas",
  "year": 1999,
  "genre": "Software Engineering"
}
```

`title` and `author` are required when creating a book; `year` and `genre` are optional.

## Sample requests

```bash
# List
curl http://localhost:3000/books

# Create
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","year":1965,"genre":"Sci-Fi"}'

# Update
curl -X PUT http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{"genre":"Classic"}'

# Delete
curl -X DELETE http://localhost:3000/books/1
```
