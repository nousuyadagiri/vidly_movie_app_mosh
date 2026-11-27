import React, { useEffect, useState } from "react";
import { useGloablContext } from "../../AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const EditMovie = () => {
  const navigate = useNavigate();
  const { getMovieID } = useGloablContext();
  const [editSlectMovie, setEditSelectMovie] = useState([]);
  const [genres, setGenres] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    genreId: "",
    numberInStock: "",
    dailyRentalRate: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch movie data
        const movieResponse = await axios.get(
          `https://vidly-be-7uvm.onrender.com/api/movies/${getMovieID}`,
        );
        const movieData = movieResponse.data;
        if (movieData) {
          console.log(movieData);
          setEditSelectMovie([movieData]); // Store the movie data in an array
          // Set the form data with fetched movie data
          setFormData({
            title: movieData.title,
            genreId: movieData.genre._id,
            numberInStock: movieData.numberInStock,
            dailyRentalRate: movieData.dailyRentalRate,
          });
        }

        // Fetch genres data
        const genresResponse = await axios.get(
          "https://vidly-be-7uvm.onrender.com/api/genres",
        );
        const genresData = genresResponse.data;
        if (genresData) {
          console.log(genresData);
          setGenres(genresData); // Store the genres data
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [getMovieID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { title, genreId, numberInStock, dailyRentalRate } = formData;
      const updatedMovie = { title, genreId, numberInStock, dailyRentalRate };
      await axios.put(
        `https://vidly-be-7uvm.onrender.com/api/movies/${getMovieID}`,
        updatedMovie,
      );

      toast.success("Movie updated successfully!.");

      navigate("/movies");
    } catch (error) {
      console.error("Error updating movie:", error);
      alert("Failed to update movie. Please try again.");
    }
  };

  return (
    <>
      <div className="row justify-content-center">
        <div className="col-xl-6">
          <div className="card shadow">
            <div className="card-body">
              <h3>Edit Movie</h3>
              {editSlectMovie.map((eachMovie) => {
                const { _id } = eachMovie;
                return (
                  <form
                    className="text-start"
                    key={_id}
                    onSubmit={handleSubmit}
                  >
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
                        {genres.map((genre) => (
                          <option key={genre._id} value={genre._id}>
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
                );
              })}
            </div>
          </div>
          {/* <button onClick={notify}>button</button> */}
        </div>
      </div>
    </>
  );
};

export default EditMovie;
