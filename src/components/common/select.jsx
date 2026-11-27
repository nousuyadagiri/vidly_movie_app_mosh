import React from "react";

const Select = ({ name, label, options, error, ...rest }) => {
  console.log(options);
  return (
    <div className="form-group mb-3">
      <label htmlFor={name}>{label}</label>
      <select name={name} id={name} {...rest} className="form-control">
        <option value="">select</option>
        {options.map((option) => (
          <option key={option._id} value={option._id}>
            {option.name}
          </option>
        ))}
      </select>
      {error && <div className="mt-1 text-danger">{error}</div>}
    </div>
  );
};

export default Select;
