import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="counter-box">
        <h1>Click Counter</h1>

        <div className="count">{count}</div>

        <button onClick={() => setCount(count + 1)}>
          Click Me to Count
        </button>
      </div>
    </div>
  );
}

export default App;