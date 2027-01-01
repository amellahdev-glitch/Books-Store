const mongoose = require("mongoose");

const bookShema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    publishYear: {
      type: Number,
      required: true,
    },
  },

  { timestamps: true },
);

const book = mongoose.model("book", bookShema);
module.exports = book ;
