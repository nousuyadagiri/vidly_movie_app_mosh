import React from "react";
import Joi from "joi-browser";
import Form from "./common/form";
import { register } from "../services/userService";
import auth from "../services/authService";
import { toast } from "react-toastify";

class RegisterForm extends Form {
  state = {
    data: { username: "", password: "", name: "" },
    errors: {},
  };
  schema = {
    username: Joi.string().required().email().label("Email"),
    password: Joi.string().required().min(5).label("Password"),
    name: Joi.string().required().label("Name"),
  };

  doSubmit = async () => {
    this.setState({ isLoading: true });
    try {
      const response = await register(this.state.data);

      auth.loginWithJwt(response.headers["x-auth-token"]);

      toast.success("Registration successful! Please login.");

      // window.location = "/login";
      this.props.history.push("/login");
    } catch (ex) {
      if (ex.response && ex.response.status === 400) {
        const errors = { ...this.state.errors };
        errors.username = ex.response.data;
        this.setState({ errors });
        toast.error(ex.response.data);
      }
    } finally {
      this.setState({ isLoading: false });
    }
  };
  render() {
    return (
      <div className="row justify-content-center">
        <div className="col-xl-5">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body">
              <h3 className="text-center">Register</h3>
              <form onSubmit={this.handleSubmit}>
                {this.renderInput("username", "Email")}
                {this.renderInput("password", "Password", "password")}
                {this.renderInput("name", "Name")}
                {this.renderButton("Register")}
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default RegisterForm;
