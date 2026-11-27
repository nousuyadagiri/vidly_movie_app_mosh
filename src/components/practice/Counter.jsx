import React, { useEffect, useState } from "react";

const Counter = (props) => {
  const { result, onDelete, id, onIncrement } = props;
  // console.log(props);

  const [countValue, setCountValue] = useState({
    value: result,
  });

  useEffect(() => {
    setCountValue((prevCount) => {
      return { ...prevCount, value: result };
    });
  }, [result]);

  const getBadgeClasses = () => {
    let classes = "badge m-2 bg-";
    classes += countValue.value === 0 ? "warning" : "success";
    return classes;
  };

  return (
    <>
      <div className="my-3">
        <span className={getBadgeClasses()}>
          {countValue.value === 0 ? "Zero" : countValue.value}
        </span>
        <button className="btn btn-secondary" onClick={() => onIncrement(id)}>
          Increment
        </button>
        <button className="btn btn-danger ms-2" onClick={() => onDelete(id)}>
          Delete
        </button>
      </div>
    </>
  );
};

export default Counter;
