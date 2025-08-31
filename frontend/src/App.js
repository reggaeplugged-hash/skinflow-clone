import React from "react";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to Skinflow Clone</h1>
      <a href="http://localhost:5000/auth/steam">
        <button style={{ padding: "12px 24px", fontSize: "18px", cursor: "pointer" }}>
          Login with Steam
        </button>
      </a>
    </div>
  );
}

export default App;
