import React from "react";

const Input = ({ name, lable, value, error, onChange }) => {
  return (
    <div className="mb-3">
      <label htmlFor="name" className="form-label">
        {lable}
      </label>
      <input
        type="text"
        className="form-control"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
      />
      {error && <div className="text-danger">{error}</div>}
    </div>
  );
};

export default Input;
