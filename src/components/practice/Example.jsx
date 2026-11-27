import React, { useState } from "react";

// import Movies from "./components/Movies";
import Counters from "./components/practice/Counters";
import Navbar from "./components/practice/Navbar";

function App() {
  const [counter, setCounter] = useState([
    { id: 1, value: 4 },
    { id: 2, value: 0 },
    { id: 3, value: 0 },
    { id: 4, value: 0 },
  ]);

  const handleDelete = (counterId) => {
    const updateData = counter.filter((item) => item.id !== counterId);
    setCounter(updateData);
  };

  const handleIncrement = (handleId) => {
    const updatingArray = counter.map((item) => {
      if (item.id === handleId) {
        return { ...item, value: item.value + 1 };
      }
      return item;
    });

    setCounter(updatingArray);
  };

  const handleReset = () => {
    const counters = counter.map((c) => {
      c.value = 0;
      return c;
    });
    setCounter(counters);
  };

  return (
    <>
      <Navbar totalCounters={counter.filter((c) => c.value > 0).length} />
      <div className="container">
        {/* <Movies /> */}
        <Counters
          onReset={handleReset}
          onIncrement={handleIncrement}
          onDelete={handleDelete}
          counter={counter}
        />
      </div>
    </>
  );
}

export default App;
