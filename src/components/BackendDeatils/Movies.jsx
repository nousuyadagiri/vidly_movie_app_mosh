import React, { useEffect, useState } from "react";
import axios from "axios";
import { fetchData } from "./FetchData";
import { useNavigate, Link } from "react-router-dom";
import { useGloablContext } from "../../AppContext";
import { toast } from "react-hot-toast";
import ExampleReducer from "../reducer/ExampleReducer";

const Movies = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [genresMovies, setGenresMovies] = useState([]);
  const [formData, setFormData] = useState({
    genreId: "",
    title: "",
    dailyRentalRate: "",
    numberInStock: "",
  });
  const { GetMoivieId } = useGloablContext();

  // get genres
  const getGenres = async () => {
    try {
      const data = await fetchData(
        "https://vidly-be-7uvm.onrender.com/api/genres",
      );
      setGenresMovies(data);
    } catch (error) {
      console.error(error);
    }
  };
  // get movies
  const getMovies = async () => {
    try {
      const data = await fetchData(
        "https://vidly-be-7uvm.onrender.com/api/movies/",
      );
      setMovies(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  // post new movies and new gneres
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let response;
      if (formData.genreId) {
        response = await axios.post(
          "https://vidly-be-7uvm.onrender.com/api/movies/",
          formData,
        );
        toast.success("Movie added successfully!.");
      } else {
        response = await axios.post(
          "https://vidly-be-7uvm.onrender.com/api/genres",
          formData,
        );
      }
      console.log(response.data);

      if (formData.genreId) {
        getMovies();
      } else {
        getGenres();
      }
      setFormData({
        genreId: "",
        title: "",
        dailyRentalRate: "",
        numberInStock: "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  //edit movie
  const handleEdit = async (movie) => {
    navigate("/editmovie");
    GetMoivieId(movie._id);
  };

  // delete movie
  const handleDelete = async (movieId) => {
    try {
      await axios.delete(
        `https://vidly-be-7uvm.onrender.com/api/movies/${movieId}`,
      );
      toast.success("Movie deleted successfully!.");
      getMovies(); // Refresh the movies list after deletion
    } catch (error) {
      console.error("Error deleting movie:", error);
    }
  };

  // child to parent data passing
  const getDataParent = (dummyData) => {
    console.log("data form child compo", dummyData);
  };

  useEffect(() => {
    getGenres();
    getMovies();
  }, []);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="text-start">
          <h5 className="mb-0">MOVIES LIST</h5>
          <span className="fw-semibold text-white">
            Total movies: {movies.length}{" "}
          </span>
        </div>
        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#exampleModal"
        >
          ADD
        </button>
      </div>
      <table className="border table table-bordered">
        <thead>
          <tr>
            <th scope="col" className="bg-primary text-white">
              NAME
            </th>
            <th scope="col" className="bg-primary text-white">
              GENRE
            </th>
            <th scope="col" className="bg-primary text-white">
              NUMBER IN STOCK
            </th>
            <th scope="col" className="bg-primary text-white">
              DAILY RENTAL RATE
            </th>
            <th scope="col" className="bg-primary text-white">
              ACTIONS
            </th>
          </tr>
        </thead>
        <tbody>
          {movies.map((eachMovie) => {
            const {
              _id,
              title,
              genre: { name },
              numberInStock,
              dailyRentalRate,
            } = eachMovie;

            return (
              <tr key={_id}>
                <td>
                  <Link
                    className="text-decoration-underline"
                    to={`/movies/${_id}`}
                  >
                    {title}
                  </Link>
                </td>
                <td>{name}</td>
                <td>{numberInStock}</td>
                <td>{dailyRentalRate}</td>
                <td>
                  <Link to={`/movies/${_id}`}>
                    <button className="btn btn-sm btn-warning me-2">
                      View More
                    </button>
                  </Link>
                  <button
                    type="button"
                    className="btn btn-sm btn-info me-2"
                    onClick={() => handleEdit(eachMovie)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(eachMovie._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header border-bottom-0">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Add new movie
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form className="text-start" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="exampleInputTitle" className="form-label">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    id="exampleInputTitle"
                    placeholder="Add title here"
                    aria-describedby="textHelp"
                    value={formData.title}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="genresMovie" className="form-label">
                    Genres
                  </label>
                  <select
                    value={formData.genreId}
                    name="genreId"
                    id="genresMovie"
                    className="form-control"
                    onChange={handleChange}
                  >
                    <option value="">Select Genre</option>
                    {genresMovies.map((genre) => (
                      <option key={genre.id} value={genre._id}>
                        {genre.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="numberInStock" className="form-label">
                    Number in Stock
                  </label>
                  <input
                    type="number"
                    name="numberInStock"
                    className="form-control"
                    id="numberInStock"
                    placeholder="Add number in stock here"
                    value={formData.numberInStock}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="dailyRentalRate" className="form-label">
                    Daily rental rate
                  </label>
                  <input
                    type="number"
                    name="dailyRentalRate"
                    className="form-control"
                    id="dailyRentalRate"
                    placeholder="Daily rental rate here"
                    value={formData.dailyRentalRate}
                    onChange={handleChange}
                  />
                </div>
                <div className="text-end pt-2">
                  <button type="submit" className="btn btn-primary">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <ExampleReducer dummyData={getDataParent} />
    </>
  );
};

export default Movies;
