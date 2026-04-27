    import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const btnStyle = {
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    margin: "5px"
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial",
        background: "linear-gradient(to right, #667eea, #764ba2)",
        height: "100vh",
        color: "white"
      }}
    >
      <h1>Counter App</h1>

      <h2 style={{ fontSize: "50px", margin: "20px 0" }}>{count}</h2>

      <button
        onClick={() => setCount(count + 1)}
        style={{ ...btnStyle, backgroundColor: "#28a745" }}
      >
        Increment
      </button>

      <button
        onClick={() => setCount(count - 1)}
        style={{ ...btnStyle, backgroundColor: "#dc3545" }}
      >
        Decrement
      </button>

      <button
        onClick={() => setCount(0)}
        style={{ ...btnStyle, backgroundColor: "#007bff" }}
      >
        Reset
      </button>
    </div>
  );
}

export default App;