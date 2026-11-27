import React, { useReducer, useState } from "react";

import { data } from "../data";

const defaultState = {
  people: data,
};

const newName = "Updated Name";

const reducer = (state, action) => {
  if (action.type === "REMOVE_PERSON") {
    const newPerson = state.people.filter(
      (eachItem) => eachItem.id !== action.payload,
    );
    return { ...state, people: newPerson };
  }
  if (action.type === "EDIT_PERSON") {
    const updatedPeople = state.people.map((eachPeople) =>
      eachPeople.id === action.payload.id
        ? { ...eachPeople, name: action.payload.newName }
        : eachPeople,
    );

    return { ...state, people: updatedPeople };
  }

  if (action.type === "RESET_ALL") {
    return { ...state, people: data };
  }
  if (action.type === "CLEAR_ALL") {
    return { ...state, people: [] };
  }

  return state;
};

// eslint-disable-next-line react/prop-types
const ExampleReducer = ({ dummyData }) => {
  const [state, dispatch] = useReducer(reducer, defaultState);

  const [dummyDataDeatils, setDummyDataDeatils] = useState("Nousu Yadagiri");

  const removePerson = (id) => {
    dispatch({ type: "REMOVE_PERSON", payload: id });
  };

  const editPerson = (id) => {
    const newName = prompt("Enter new name:"); // <-- get newName from user
    if (newName) {
      dispatch({ type: "EDIT_PERSON", payload: { id, newName } });
    }
  };

  const resetAll = () => {
    dispatch({ type: "RESET_ALL" });
  };
  const ClearAll = () => {
    dispatch({ type: "CLEAR_ALL" });
  };

  dummyData(dummyDataDeatils);

  return (
    <div>
      {state.people.map((eachPerson) => {
        const { id, name } = eachPerson;
        return (
          <div key={id}>
            <h3>{name}</h3>
            <button
              type="button"
              className="btn btn-sm btn-danger"
              onClick={() => removePerson(id)}
            >
              Delete
            </button>
            <button
              className="btn btn-sm btn-info"
              type="button"
              onClick={() => editPerson(id)}
            >
              Edit
            </button>
          </div>
        );
      })}
      {state.people.length < 1 ? (
        <button
          className="btn btn-lg mt-4 btn-info"
          type="button"
          onClick={() => resetAll()}
        >
          Reset
        </button>
      ) : (
        <button
          type="button"
          className="btn btn-info btn-lg mt-4"
          onClick={() => ClearAll()}
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default ExampleReducer;
