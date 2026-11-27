import React, { Component } from "react";
import Joi from "joi-browser";
import Input from "./input";
import Select from "./select";

class Form extends Component {
  state = {
    data: {},
    errors: {},
    isLoading: false,
  };

  //error validate
  validate = () => {
    const options = { abortEarly: false };
    const { error } = Joi.validate(this.state.data, this.schema, options);
    if (!error) return null;

    const errors = {};
    for (let item of error.details) {
      errors[item.path[0]] = item.message;
    }
    // console.log(errors);
    return errors;
  };

  // validate the errors
  validateProperty = ({ name, value }) => {
    const obj = { [name]: value };
    const schema = { [name]: this.schema[name] };
    const { error } = Joi.validate(obj, schema);
    return error ? error.details[0].message : null;
  };

  //handlechange
  handleChange = ({ target: input }) => {
    const errors = { ...this.state.errors };
    const errorMessage = this.validateProperty(input);
    if (errorMessage) errors[input.name] = errorMessage;
    else delete errors[input.name];

    const data = { ...this.state.data };
    data[input.name] = input.value;
    this.setState({ data, errors });
  };

  //handlesubmit
  handleSubmit = (e) => {
    e.preventDefault();

    const errors = this.validate();

    this.setState({ errors: errors || {} });
    if (errors) return;

    this.doSubmit();
    console.log(this.state.data);
  };

  /// render button
  renderButton(label) {
    return (
      <button
        disabled={this.validate() || this.state.isLoading}
        type="submit"
        className="btn btn-primary"
      >
        {this.state.isLoading ? (
          <div
            className="spinner-border text-light spinner-border-sm"
            role="status"
          ></div>
        ) : (
          label
        )}
      </button>
    );
  }

  //render select
  renderSelect(name, label, options) {
    const { data, errors } = this.state;

    return (
      <Select
        name={name}
        value={data[name]}
        label={label}
        options={options}
        onChange={this.handleChange}
        error={errors[name]}
      />
    );
  }

  //render input
  renderInput(name, label, type = "text") {
    const { data, errors } = this.state;
    return (
        <Input
          type={type}
          name={name}
          value={data[name]}
          lable={label}
          onChange={this.handleChange}
          error={errors[name]}
        />
        
    );
  }
}

export default Form;
