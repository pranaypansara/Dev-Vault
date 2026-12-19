import { useState } from "react";

function CounterComponent() {
  const [cnt, setCnt] = useState(0);

  const increment = () => {
    setCnt(cnt + 1);
  };

  const decrement = () => {
    setCnt(cnt - 1);
  };

  const reset = () => {
    setCnt(0);
  };

  return (
    <div className="counter-container">
      <p className="count-display">{cnt}</p>
      <button className="count-button" onClick={decrement}>
        Decrement
      </button>
      <button className="count-button" onClick={reset}>
        Reset
      </button>
      <button className="count-button" onClick={increment}>
        Increment
      </button>
    </div>
  );
}

export default CounterComponent;
