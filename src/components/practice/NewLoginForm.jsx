import React, { useState } from "react";
import Joi from "joi-browser";

const NewLoginForm = () => {
  const [newForm, setNewForm] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Schema for validation
  const loginSchema = {
    username: Joi.string().required().label("Username"),
    password: Joi.string().required().label("Password"),
  };

  // Validate individual property
  const validateProperty = ({ name, value }) => {
    const obj = { [name]: value };

    const schema = { [name]: loginSchema[name] };

    const { error } = Joi.validate(obj, schema);

    return error ? error.details[0].message : "";
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    const errorMessage = validateProperty(e.target);

    setErrors({ ...errors, [name]: errorMessage });

    setNewForm({ ...newForm, [name]: value });
  };

  // Validate the entire form
  const validate = () => {
    const options = { abortEarly: false };

    const { error } = Joi.validate(newForm, loginSchema, options);
    if (!error) return null;

    const allErrors = {};
    for (let item of error.details) {
      allErrors[item.path[0]] = item.message;
    }
    return allErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors || {});
    if (validationErrors) return;

    console.log(newForm);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-xl-5">
        <div className="card border-0 shadow-sm">
          <div className="card-body">
            <h3 className="mb-4 text-center">Login</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  className="form-control"
                  placeholder="Enter your name"
                  name="username"
                  id="username"
                  value={newForm.username}
                  onChange={handleChange}
                />
                {errors.username && (
                  <div className="text-danger mt-1">{errors.username}</div>
                )}
              </div>
              <div className="mb-4">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  className="form-control"
                  placeholder="Enter your password"
                  name="password"
                  id="password"
                  value={newForm.password}
                  onChange={handleChange}
                />
                {errors.password && (
                  <div className="text-danger mt-1">{errors.password}</div>
                )}
              </div>
              <div className="d-grid">
                <button
                  disabled={validate()}
                  className="btn btn-primary"
                  type="submit"
                >
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewLoginForm;
