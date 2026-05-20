const express = require("express");
const {
  listBooks,
  createBook,
  updateBook,
  deleteBook
} = require("../controllers/booksController");

const router = express.Router();

router.get("/", listBooks);
router.post("/", createBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

module.exports = router;
