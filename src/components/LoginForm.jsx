import React from "react";
import { Redirect } from "react-router-dom";
import Joi from "joi-browser";
import Form from "./common/form";
import auth from "../services/authService";
import { toast } from "react-toastify";

class LoginForm extends Form {
  state = {
    data: { username: "", password: "" },
    errors: {},
    isLoading: false,
  };

  // Schema for validation
  schema = {
    username: Joi.string().required().label("Email"),
    password: Joi.string().required().label("Password"),
  };

  doSubmit = async () => {
    this.setState({ isLoading: true });

    try {
      // debugger;
      const { data } = this.state;
      await auth.login(data.username, data.password);

      const { state } = this.props.location;
      toast.success("Login successful");
      setTimeout(() => {
        window.location = state ? state.from.pathname : "/";
      }, 1000);

      // this.props.history.push("/movies");
    } catch (ex) {
      if (ex.response && ex.response.status === 400) {
        const errors = { ...this.state.errors };
        errors.username = ex.response.data;
        errors.password = ex.response.data;
        this.setState({ errors });
        toast.error(ex.response.data);
      } else {
        toast.error(ex.response.data);
      }
    } finally {
      this.setState({ isLoading: false });
    }
  };

  render() {
    // if (auth.getCurrentUser()) return <Redirect to="/" />;
    return (
      <div className="row justify-content-center">
        <div className="col-xl-5">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body">
              <h3 className="text-center">Login</h3>
              <form onSubmit={this.handleSubmit}>
                {this.renderInput("username", "Email")}
                {this.renderInput("password", "Password", "password")}
                {this.renderButton("Login")}
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default LoginForm;
