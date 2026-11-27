import React from "react";
import { useFunctionContext } from "../context/FunctionContext";

export const Input = React.forwardRef(
  ({ type, name, id, placeholder, setNewForm, autoFocus, error, value }, ref) => {

    const { handleChange } = useFunctionContext();

    return (
      <>
        <input
          className="form-control"
          autoFocus={autoFocus}
          type={type}
          id={id || name}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={(e) => handleChange(e, setNewForm)}
          ref={ref} // Forward the ref to the input element
        />
        {error && <div className="alert alert-danger text-start">{error}</div>}
      </>
    );
  }
);

