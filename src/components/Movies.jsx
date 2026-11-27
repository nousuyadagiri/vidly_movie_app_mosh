import React, { useState, useEffect } from "react";
import { getMovies } from "../services/fakeMovieService";
import ListGroup from "./common/ListGroup";
import Pagination from "./common/Pagination";
import Paginate from "../utils/Paginate";
import { getGenres } from "../services/fakeGenreService";
import MoviesTable from "./MoviesTable";
import _ from "lodash";

const Movies = () => {
  const [movies, setMovies] = useState({
    movie: [],
    genres: [],
    currentPage: 1,
    pageSize: 4,
    seletedGenre: null,
    sortColumn: { path: "title", order: "asc" },
  });
  const {
    movie: allMovies,
    currentPage,
    pageSize,
    genres,
    seletedGenre,
    sortColumn,
  } = movies;

  /// movies delete
  const handleDelete = (eachMovie) => {
    const movie = allMovies?.filter((item) => item._id !== eachMovie._id);
    console.log(movie);
    setMovies({
      ...movies,
      movie,
    });
  };

  /// total movies length
  const moviesLength = allMovies?.length;

  const noMovie = () => {
    let calsses = moviesLength === 0 ? "text-danger" : "text-dark";
    return calsses;
  };
  /// movies like
  const handleLike = (id) => {
    const singleMovie = allMovies?.find((item) => item._id === id);
    singleMovie.liked = !singleMovie.liked;
    setMovies({
      ...movies,
      singleMovie,
    });
  };
  // pagination
  const handlePageChange = (page) => {
    setMovies({
      ...movies,
      currentPage: page,
    });
  };

  //get genres
  const handleGenreSelect = (genre) => {
    setMovies({
      ...movies,
      seletedGenre: genre,
    });
  };

  // handle sort
  const handleSort = (sortColumn) => {
    setMovies({
      ...movies,
      sortColumn,
    });
  };

  const getPageData = () => {
    // sorting
    const filtered =
      seletedGenre && seletedGenre._id
        ? allMovies.filter((m) => m.genre._id === seletedGenre._id)
        : allMovies;

    const sorted = _.orderBy(filtered, [sortColumn.path], [sortColumn.order]);

    const movie = Paginate(sorted, currentPage, pageSize);

    return { totalCount: filtered.length, data: movie };
  };

  const { totalCount, data: movie } = getPageData();

  // get movies and genres
  useEffect(() => {
    const genres = [{ name: "All Genres" }, ...getGenres()];
    setMovies({
      ...movies,
      movie: getMovies(),
      genres,
      currentPage: 1,
    });
  }, []);

  return (
    <>
      <div className="row">
        <div className="col-2">
          <ListGroup
            items={genres}
            onItemSelect={handleGenreSelect}
            selectedItem={movies.seletedGenre}
          />
        </div>
        <div className="col">
          <h4 className={noMovie()}>
            {totalCount === 0
              ? "There are no movies in the database"
              : `Showing ${totalCount} movies in the database`}
          </h4>
          <div className="card shadow-sm border-0 mt-4">
            <div className="card-body">
              <MoviesTable
                movie={movie}
                sortColumn={sortColumn}
                onLike={handleLike}
                onDelete={handleDelete}
                onSort={handleSort}
              />
              <Pagination
                itemsCount={totalCount}
                pageSize={movies.pageSize}
                currentPage={movies.currentPage}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Movies;
