import useCounter from "../hooks/useCounter";

function Counter({ title, initialValue }) {
  const {
    count,
    increment,
    decrement,
    reset,
  } = useCounter(initialValue);

  return (
    <div className="counter">
      <h2>{title}</h2>

      <div className="count">{count}</div>

      <div className="btn-group">
        <button
          className="increment"
          onClick={increment}
        >
          Increment
        </button>

        <button
          className="decrement"
          onClick={decrement}
        >
          Decrement
        </button>

        <button
          className="reset"
          onClick={reset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;