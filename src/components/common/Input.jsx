import React, { Component } from "react";

class Input extends Component {
  state = {
    isPasswordVisible: false,
  };

  handlePasswordToggle = () => {
    this.setState((prevState) => ({
      isPasswordVisible: !prevState.isPasswordVisible,
    }));
  };

  render() {
    const { name, lable, error, type, ...rest } = this.props;
   
    const { isPasswordVisible } = this.state;

    return (
      <div className="mb-3" style={{ position: "relative" }}>
        <label htmlFor={name} className="form-label">
          {lable}
        </label>
        <input
          {...rest}
          type={isPasswordVisible && type === "password" ? "text" : type}
          name={name}
          id={name}
          className="form-control"
        />
        {type === "password" && (
          <i
            className={`ri-eye${
              isPasswordVisible ? "" : "-off"
            }-line view_password`}
            onClick={this.handlePasswordToggle}
          ></i>
        )}
        {error && <div className="text-danger mt-1">{error}</div>}
      </div>
    );
  }
}

export default Input;
