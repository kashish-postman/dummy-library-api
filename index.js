const express = require("express");
const booksRouter = require("./routes/books");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Dummy Library API",
    endpoints: {
      "GET /books": "List all books",
      "POST /books": "Add a new book",
      "PUT /books/:id": "Update an existing book",
      "DELETE /books/:id": "Remove a book"
    }
  });
});

app.use("/books", booksRouter);

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found.` });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Library API running at http://localhost:${PORT}`);
});

module.exports = app;
