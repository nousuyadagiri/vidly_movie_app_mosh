import React, { useState } from "react";
import Joi from "joi";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useFunctionContext } from "../context/FunctionContext";
import { Input } from "../common/Input";
import { defaultUrl } from "../utils/Utils";
import { Link } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();
  const { passwordViewRef, viewsPassword, viewPassword } = useFunctionContext();

  const [newForm, setNewForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const registerSchema = Joi.object({
    name: Joi.string().min(3).max(50).required().label("name"),
    email: Joi.string()
      .email({ tlds: { allow: false } })
      .min(3)
      .max(100)
      .required()
      .label("Email"),
    password: Joi.string().min(3).max(255).required().label("Password"),
  });

  const validateForm = () => {
    const options = { abortEarly: false };
    const { error } = registerSchema.validate(newForm, options);
   
    if (error) {
      const errors = {};
      for (let item of error.details) {
        errors[item.path[0]] = item.message;
      }
      return errors;
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (errors) {
      toast.error("Please fix the errors in the form.");
      return;
    }

    try {
      await axios.post(`${defaultUrl}/users/register`, newForm);
      toast.success("Successfully registered.");
      navigate("/movies");
      setNewForm({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Error while registering. Please try again.");
    }
  };

  return (
    <>
      <div className="row justify-content-center">
        <div className="col-xl-5">
          <div className="card">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <h1 className="h3 mb-5 fw-semibold">Please sign up</h1>

                <div className="form-floating mb-4">
                  <Input
                    type={"text"}
                    value={newForm["name"]}
                    name={"name"}
                    placeholder={"name"}
                    id={"name"}
                    setNewForm={setNewForm}
                    autoFocus
                  />
                  <label htmlFor="name">name</label>
                </div>
                <div className="form-floating mb-4">
                  <Input
                    type={"email"}
                    value={newForm["email"]}
                    name={"email"}
                    placeholder={"John@gmail.com"}
                    id={"email"}
                    setNewForm={setNewForm}
                  />
                  <label htmlFor="email">Email</label>
                </div>
                <div className="form-floating mb-4">
                  <Input
                    type={"password"}
                    value={newForm["password"]}
                    name={"password"}
                    placeholder={"Password"}
                    id={"password"}
                    setNewForm={setNewForm}
                    ref={passwordViewRef}
                  />
                  <label htmlFor="password">Password</label>
                  <span
                    className="position-absolute view_password"
                    onClick={viewPassword}
                  >
                    {viewsPassword ? (
                      <i className="ri-eye-line"></i>
                    ) : (
                      <i className="ri-eye-off-line"></i>
                    )}
                  </span>
                </div>
                <button
                  className="btn btn-primary w-100 py-2"
                  type="submit"
                  disabled={validateForm()}
                >
                  Sign up
                </button>
                <p className="mt-3">
                  Have an account?{" "}
                  <Link to="/register" className="text-primary">
                    Sigin
                  </Link>
                </p>
                <p className="mt-5 mb-3 text-body-secondary">
                  &copy; copywrite hakuna matata 2024
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
