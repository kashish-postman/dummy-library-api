const { books, getNextId } = require("../data/books");

const findBookIndex = (id) => books.findIndex((book) => book.id === id);

const listBooks = (req, res) => {
  res.status(200).json({ count: books.length, books });
};

const createBook = (req, res) => {
  const { title, author, year, genre } = req.body || {};

  if (!title || !author) {
    return res.status(400).json({
      error: "Both 'title' and 'author' are required to add a book."
    });
  }

  const newBook = {
    id: getNextId(),
    title,
    author,
    year: year ?? null,
    genre: genre ?? null
  };

  books.push(newBook);
  res.status(201).json(newBook);
};

const updateBook = (req, res) => {
  const id = Number(req.params.id);
  const index = findBookIndex(id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with id ${id} not found.` });
  }

  const { title, author, year, genre } = req.body || {};
  const updated = {
    ...books[index],
    ...(title !== undefined && { title }),
    ...(author !== undefined && { author }),
    ...(year !== undefined && { year }),
    ...(genre !== undefined && { genre })
  };

  books[index] = updated;
  res.status(200).json(updated);
};

const deleteBook = (req, res) => {
  const id = Number(req.params.id);
  const index = findBookIndex(id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with id ${id} not found.` });
  }

  const [removed] = books.splice(index, 1);
  res.status(200).json({ message: "Book deleted.", book: removed });
};

module.exports = {
  listBooks,
  createBook,
  updateBook,
  deleteBook
};
