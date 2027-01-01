import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function DeleteBook() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const handleDeleteBook = () => {
    setLoading(true);

    if (!window.confirm("Delete this book? This can't be undone.")) {
      return;
    }
    axios
      .delete(`http://localhost:3000/books/delete/${id}`)
      .then(() => {
        alert("book deleted");
        navigate("/");
      })
      .catch((err) => {
        setLoading(false);
        console.log(err);
        alert("something went wrong");
      })
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <div>
      <button onClick={handleDeleteBook}>
        {loading ? "Loading..." : "Delete"}
      </button>
    </div>
  );
}
