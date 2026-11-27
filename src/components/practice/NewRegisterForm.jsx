import React, { useState } from "react";
import Joi from "joi-browser";

const NewRegisterForm = () => {
  const [newForm, setNewForm] = useState({
    username: "",
    password: "",
    name: "",
  });

  const [errors, setErrors] = useState({});

  //register schema
  const registerSchema = {
    username: Joi.string().email().required().label("Username"),
    password: Joi.string().required().min(5).label("Password"),
    name: Joi.string().required().label("Name"),
  };

  //validate property the errors
  const validateProperty = ({ name, value }) => {
    const obj = { [name]: value };

    const schema = { [name]: registerSchema[name] };

    const { error } = Joi.validate(obj, schema);
    return error ? error.details[0].message : null;
  };

  // handlechange
  const handleChange = (e) => {
    const { name, value } = e.target;

    setNewForm({
      ...newForm,
      [name]: value,
    });

    const errorMessage = validateProperty(e.target);
    setErrors({ ...errors, [name]: errorMessage });
  };

  // validate errors
  const validate = () => {
    const options = { abortEarly: false };

    const { error } = Joi.validate(newForm, registerSchema, options);
    if (!error) return null;

    const allErrors = {};
    for (let item of error.details) {
      allErrors[item.path[0]] = item.message;
    }

    return allErrors;
  };

  //handlesubmit
  const handleSubmit = (e) => {
    e.preventDefault();
    const validateErrors = validate();

    setErrors(validateErrors || {});
    if (validateErrors) return;
    console.log(newForm);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-xl-5">
        <div className="card border-0 shadow-sm rounded-3">
          <div className="card-body">
            <h3 className="mb-3 text-center">Register Here</h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label" htmlFor="username">
                  Username
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  id="username"
                  value={newForm.username}
                  onChange={handleChange}
                />
                {errors && (
                  <div className="mt-1 text-danger">{errors.username}</div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="password">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  id="password"
                  value={newForm.password}
                  onChange={handleChange}
                />
                {errors && (
                  <div className="mt-1 text-danger">{errors.password}</div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="name">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  id="name"
                  value={newForm.name}
                  onChange={handleChange}
                />
                {errors && (
                  <div className="mt-1 text-danger">{errors.name}</div>
                )}
              </div>
              <button
                disabled={validate()}
                className="btn btn-primary"
                type="submit"
              >
                Save
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewRegisterForm;
