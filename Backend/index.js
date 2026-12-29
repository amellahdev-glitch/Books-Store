const express = require("express");
const mongoose = require("mongoose");
const bookRoute = require("./routes/booksRoutes");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/books", bookRoute);

// connection with the data base
mongoose
  .connect("mongodb://admin:admin@localhost:27017/?authSource=admin")
  .then(() => {
    app.listen(3000, () => {
      console.log("http://localhost:3000/books");
    });
    console.log("connected");
  })
  .catch((err) => console.log({ message: err.message }));
