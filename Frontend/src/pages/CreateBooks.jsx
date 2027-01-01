import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Spinner from "../components/Spinner";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateBooks() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pubY, setPubY] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const HandleCreate = (e) => {
    e.preventDefault();

    const data = {
      title: title.trim(),
      author: author.trim(),
      publishYear: Number(pubY),
    };

    setLoading(true);

    if (
      data.title.trim() === "" ||
      data.author.trim() === "" ||
      data.publishYear < 1000 ||
      data.publishYear > 9999
    ) {
      console.log("Please fill in all fields");
      setLoading(false);
      return;
    }

    axios
      .post("http://localhost:3000/books/add", data)
      .then((res) => {
        console.log("data created " + res.data);
        setTitle("");
        setAuthor("");
        setPubY(0);
        navigate("/")
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="container">
      <form
        method="post"
        onSubmit={HandleCreate}
        className="w-100 d-flex align-items-center"
      >
        <div className="w-50 d-flex flex-column gap-2">
          <div className="d-flex justify-content-between">
            <label htmlFor="title">Title</label>
            <input
              id="title"
                          type="text"
                          value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-between">
            <label htmlFor="author">Author</label>
            <input
              id="author"
                          type="text"
                          value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-between">
            <label htmlFor="pubY">year of publish</label>
            <input
              id="pubY"
                          type="number"
                          value={pubY}
              min="1000"
              max="9999"
              onChange={(e) => setPubY(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-between">
            <button type="submit" disabled={loading}>
              {loading ? <Spinner /> : "Save"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
