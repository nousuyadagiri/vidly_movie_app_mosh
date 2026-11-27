import React from "react";
import Like from "./common/Like";
import Table from "./common/Table";
import { Link } from "react-router-dom";

const MoviesTable = (props) => {
  const { movie, onDelete, onLike, sortColumn, onSort } = props;

  const columns = [
    {
      path: "title",
      lable: "Title",
      content: (movie) => (
        <Link to={`/movies/${movie._id}`}>{movie.title}</Link>
      ),
    },
    { path: "genre.name", lable: "Genre" },
    { path: "numberInStock", lable: "Stock" },
    { path: "dailyRentalRate", lable: "Rate" },
    {
      path: "like",
      content: (movie) => (
        <Like liked={movie.liked} onClick={() => onLike(movie)} />
      ),
    },
    {
      path: "action",
      content: (movie) => (
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(movie)}
        >
          Delete
        </button>
      ),
    },
  ];

  return (
    <>
      <Table
        columns={columns}
        data={movie}
        sortColumn={sortColumn}
        onSort={onSort}
      />
    </>
  );
};

export default MoviesTable;
