import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import Spinner from "../components/Spinner";
import { Link } from "react-router-dom";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    axios
      .get("http://localhost:3000/books")
      .then((res) => {
        setBooks(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-4">
      <div className="">
        <h1 className="fs-3xl">Book List</h1>
        {loading ? (
          <Spinner />
        ) : (
          <table className="w-75 table theme-secondary">
            <thead>
              <tr className="theme-secondary">
                <th scope="col">title</th>
                <th scope="col">author</th>
                <th scope="col">publish Year</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr className="theme-seconary" key={book._id}>
                  <td className="">{book.title}</td>
                  <td className="">{book.author}</td>
                  <td className="">{book.publishYear}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Link to={`/update/${book._id}`} className="btn-outline theme-warning text-decoration-none border-0">
                        edit✎
                      </Link>
                      <Link
                        to={`/delete/${book._id}`}
                        className="btn-outline theme-danger border-0 text-decoration-none"
                      >
                        delete
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Link to={'/create'} className="btn bg-secondary">add a book</Link>
    </div>
  );
}
