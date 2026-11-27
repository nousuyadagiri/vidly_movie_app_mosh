import Counter from "./Counter";

const Counters = (props) => {
  const { counter, onReset, onDelete, onIncrement } = props;
  return (
    <>
      <button className="btn btn-lg btn-primary" onClick={onReset}>
        Reset all
      </button>
      {counter.map((counter) => {
        const { id, value } = counter;

        return (
          <Counter
            key={id}
            onDelete={onDelete}
            onIncrement={onIncrement}
            result={value}
            id={counter.id}
          />
        );
      })}
    </>
  );
};

export default Counters;
