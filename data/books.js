// In-memory data store seeded with a few sample books.
// In a real app this would be backed by a database.

const books = [
  {
    id: 1,
    title: "The Pragmatic Programmer",
    author: "Andy Hunt & Dave Thomas",
    year: 1999,
    genre: "Software Engineering"
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    year: 2008,
    genre: "Software Engineering"
  },
  {
    id: 3,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937,
    genre: "Fantasy"
  }
];

let nextId = books.length + 1;

const getNextId = () => nextId++;

module.exports = { books, getNextId };
