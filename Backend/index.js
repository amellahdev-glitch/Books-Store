const express = require("express");
const mongoose = require("mongoose");
const { book } = require("./models/bookModel");

const app = express();
app.use(express.json());

// get a message from the server
// app.get("/", (req, res) => {
//   res.status(200).json({ message: "u are in the server" });
// });

// get all the books
app.get("/", async (req, res) => {
  try {
    const books = await book.find();
    res.status(201).json(books);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: err.message });
  }
});

// add a book
app.post("/add", async (req, res) => {
  try {
    const newBook = req.body;

    const result = await book.create(newBook);
    res.status(200).json(result);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: err.message });
  }
});

// get one book by id
app.get("/:id", async (req, res) => {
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

// update a book
app.put("/update/:id", (req, res) => {
  const id = req.params.id;
  const updatedBook = book.findByIdAndUpdate(id, req.body);
  res.status(200).json(updatedBook);
});

// delete a book
app.delete("/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deletedBook = await book.findByIdAndDelete(id);
    res.status(200).json(deletedBook);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// connection with the data base
mongoose
  .connect("mongodb://admin:admin@localhost:27017/?authSource=admin")
  .then(() => {
    app.listen(3000, () => {
      console.log("http://localhost:3000");
    });
    console.log("connected");
  })
  .catch((err) => console.log({ message: err.message }));
