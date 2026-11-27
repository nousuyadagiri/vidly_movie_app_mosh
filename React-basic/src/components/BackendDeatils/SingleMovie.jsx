import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchData } from "./FetchData";

const SingleMovie = () => {
  const { movieId } = useParams();
  const [movieData, setMovieData] = useState(null);
  const navigate= useNavigate();

  useEffect(() => {
    const getSingleMovie = async () => {
      try {
        const data = await fetchData(
          `https://vidly-be-7uvm.onrender.com/api/movies/${movieId}`
        );
        setMovieData(data);
      } catch (error) {
        console.error(error);
      }
    };
    getSingleMovie();
  }, [movieId]);

  if (!movieData) {
    return <h5>Loading...</h5>;
  }

  const {
    _id,
    title,
    genre: { name },
    numberInStock,
    dailyRentalRate,
  } = movieData;

  return (
    <>
      <div className="row justify-content-center">
        <div className="col-xl-8">
          <div className="card">
            <div className="card-body">
              <table className="border table table-bordered">
                <tbody>
                  <tr>
                    <th>Title</th>
                    <td>{title}</td>
                  </tr>
                  <tr>
                    <th>Name</th>
                    <td>{name}</td>
                  </tr>
                  <tr>
                    <th>ID</th>
                    <td>{_id}</td>
                  </tr>
                  <tr>
                    <th>NumberInStock</th>
                    <td>{numberInStock}</td>
                  </tr>
                  <tr>
                    <th>DailyRentalRate</th>
                    <td>{dailyRentalRate}</td>
                  </tr>
                </tbody>
              </table>
              <div className="text-end">
                <button className="btn btn-sm btn-primary" onClick={()=> navigate("/movies")}>Return to movies</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleMovie;
