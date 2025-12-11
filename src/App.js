import { useState } from "react";

function App() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");

  const handleCheck = () => {
    // Check for non-number
    if (isNaN(number) || number === "") {
      setMessage("Not a valid number!");
      return;
    }

    const num = Number(number);

    if (num % 2 === 0) {
      setMessage(`The number ${num} is even!`);
    } else {
      setMessage(`Oops, ${num} is odd!`);
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <input
        type="text"
        name="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
      />

      <button onClick={handleCheck}>Check</button>

      {message && <p>{message}</p>}
    </div>
  );
}

export default App;
