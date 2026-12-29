const mongoose = require("mongoose");

const bookShema = mongoose.Schema(
  {
    title: {
      type: String,
      require: true,
    },
    author: {
      type: String,
      require: true,
    },
    publishYear: {
      type: Number,
      require: true,
    },
  },

  { timestamps: true },
);

const book = mongoose.model("book", bookShema);
module.exports = { book };
