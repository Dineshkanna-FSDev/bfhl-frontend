import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    setResult(null);

    try {
      const dataArray = input.split(",").map(item => item.trim());

      const res = await fetch("https://bfhl-backend-1-t8jc.onrender.com/bfhl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ data: dataArray })
      });

      const data = await res.json();
      setResult(data);

    } catch (err) {
      setError("Failed to fetch API");
    }
  };

  return (
    <div className="container">
      <h1>BFHL Full Stack Challenge</h1>

      <textarea
        placeholder='Enter data like: A->B, A->C, B->D'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleSubmit}>Submit</button>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="result">
          <h2>Response</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;