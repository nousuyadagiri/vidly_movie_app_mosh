import React from "react";
import Joi from "joi-browser";
import Form from "./common/form";
import { getGenres } from "../services/genreService";
import { getMovie, saveMovie } from "../services/movieService";
import { toast } from "react-toastify";

class MovieForm extends Form {
  state = {
    data: {
      title: "",
      genreId: "",
      numberInStock: "",
      dailyRentalRate: "",
    },
    genres: [],
    errors: {},
    loading: false,
    error: null,
  };

  schema = {
    _id: Joi.string(),
    title: Joi.string().required().label("Title"),
    genreId: Joi.string().required().label("Genre"),
    numberInStock: Joi.number()
      .required()
      .min(0)
      .max(100)
      .label("Number in Stock"),
    dailyRentalRate: Joi.number()
      .required()
      .min(0)
      .max(10)
      .label("Daily Rental Rate"),
  };

  async componentDidMount() {
    this.setState({ loading: true });
    try {
      await this.populateGenres();
      await this.populateMovie();
      this.setState({ loading: false });
    } catch (error) {
      console.error("Error fetching data:", error);
      this.setState({ error: error.message, loading: false });
    }
  }

  async populateGenres() {
    try {
      const { data: genres } = await getGenres();
      this.setState({ genres });
    } catch (error) {
      // Handle error or log it if necessary
      console.error("Error fetching genres", error);
    }
  }

  async populateMovie() {
    try {
      const movieId = this.props.match.params.id;
      if (movieId === "new") return;

      const { data: movie } = await getMovie(movieId);
      this.setState({ data: this.mapToViewModel(movie) });
    } catch (ex) {
      if (ex.response && ex.response.status === 404)
        this.props.history.replace("/not-found");
    }
  }

  mapToViewModel(movie) {
    return {
      _id: movie._id,
      title: movie.title,
      genreId: movie.genre._id,
      numberInStock: movie.numberInStock,
      dailyRentalRate: movie.dailyRentalRate,
    };
  }

  doSubmit = async () => {
    this.setState({ isLoading: true });
    try {
      await saveMovie(this.state.data);
      this.props.history.push("/movies");
      toast.success("Movie added successfully");
    } catch (error) {
      if (error.response && error.response.status === 400) {
        toast.error(error.response.data);
      } 
    }finally {
      this.setState({ isLoading: false });
    }
  };

  render() {
    const { loading, error } = this.state;

    if (loading) {
      return (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "70vh" }}
        >
          <div className="wrapper">
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="shadow"></div>
            <div className="shadow"></div>
            <div className="shadow"></div>
          </div>
        </div>
      );
    }

    if (error) {
      return <div>Error: {error}</div>;
    }

    return (
      <div className="row justify-content-center">
        <div className="col-xl-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h3 className="text-center">Movie Form</h3>
              <form onSubmit={this.handleSubmit}>
                {this.renderInput("title", "Title")}
                {this.renderSelect("genreId", "Genre", this.state.genres)}
                {this.renderInput("numberInStock", "Number in Stock", "number")}
                {this.renderInput(
                  "dailyRentalRate",
                  "Daily Rental Rate",
                  "number"
                )}
                {this.renderButton("Save")}
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default MovieForm;
