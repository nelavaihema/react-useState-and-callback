import { useState } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <input
        type={show ? "text" : "password"}
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>

      <p>Password: {password}</p>
    </div>
  );
}

export default App;