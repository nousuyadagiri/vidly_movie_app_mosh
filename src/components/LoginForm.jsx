import React, { useState } from "react";
import Joi from "joi-browser";
import Input from "./common/Input";

const LoginForm = () => {
  const [newForm, setNewForm] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  //loginSchema
  const loginSchema = {
    username: Joi.string().required().label("Username"),
    password: Joi.string().required().label("Password"),
  };

  //validate the errors
  const validate = () => {
    const options = { abortEarly: false };
    const { error } = Joi.validate(newForm, loginSchema, options);
    if (!error) return null;

    const errors = {};
    for (let item of error.details) {
      errors[item.path[0]] = item.message;
    }
    return errors;
  };

  // validating the error
  const validateProperty = ({ name, value }) => {
    const obj = { [name]: value };

    const schema = { [name]: loginSchema[name] };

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
    if (errorMessage) errors[e.target.name] = errorMessage;
    else delete errors[e.target.name];
  };

  //handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validate();
    setErrors(errors || {});

    if (errors) return;

    console.log(newForm);
  };
  return (
    <div className="row justify-content-center">
      <div className="col-xl-5">
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body">
            <h3 className="text-center fw-semibold mb-4">Login Form</h3>
            <form onSubmit={handleSubmit}>
              <Input
                name="username"
                value={newForm.username}
                lable="Username"
                onChange={handleChange}
                error={errors.username}
              />
              <Input
                name="password"
                value={newForm.password}
                lable="Password"
                onChange={handleChange}
                error={errors.password}
              />
              <button
                disabled={validate()}
                type="submit"
                className="btn btn-primary"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
