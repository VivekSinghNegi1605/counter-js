import "./App.css";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [by, setBy] = useState(1);

  const handleChange = (e) => {
    const value = e.target.value;

    if (value === "") {
      setBy("");
      return;
    }

    const number = Number(value);

    if (Number.isInteger(number) && number > 0) {
      setBy(number);
    }
  };

  const increment = () => {
    if (by) setCount((prev) => prev + Number(by));
  };

  const decrement = () => {
    if (by)
      setCount((prev) =>
        prev - Number(by) >= 0 ? prev - Number(by) : 0
      );
  };

  const reset = () => {
    setCount(0);
    setBy(1);
  };

  return (
    <>
      <h2>Counter</h2>
      <p>{count}</p>

      <label>Increment/Decrement by</label>
      <input
        type="number"
        min="1"
        value={by}
        onChange={handleChange}
      />

      <div className="buttons-container">
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>Reset</button>
      </div>
    </>
  );
}

export default App;