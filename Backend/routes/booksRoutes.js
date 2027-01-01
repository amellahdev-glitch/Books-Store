const express = require("express");
const book = require("../models/bookModel");
const router = express.Router();

// get all the books
router.get("/", async (req, res) => {
  try {
    const books = await book.find();
    res.status(200).json(books);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: err.message });
  }
});

// get one book by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await book.findById(id);

    if (!result) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// add a book
  router.post("/add", async (req, res) => {
    try {
      const newBook = req.body;

      const existingBook = await book.findOne({ title: newBook.title });

      if (existingBook) {
        return res.status(400).json({ message: "this book is already exists" });
      }

      const result = await book.create(newBook);
      res.status(200).json(result);
    } catch (err) {
      console.log(err.message);
      res.status(500).json({ message: err.message });
    }
  });

// update a book
router.put("/update/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updatedBook = await book.findByIdAndUpdate(id, req.body);

    if (!updatedBook) {
      return res.status(404).json({message: 'book not found'})
    }

    res.status(200).json(updatedBook);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// delete a book
router.delete("/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deletedBook = await book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({message: 'book not found'})
    }

    res.status(200).json(deletedBook);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
