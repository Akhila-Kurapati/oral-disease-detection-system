import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [unlock, setUnlock] = useState(false);

 
  useEffect(() => {
    setUsername("");
    setPassword("");
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.success) {
    
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", username);

        navigate("/questionnaire");
      } else {
        alert("Invalid username or password");
      }
    } catch (err) {
      alert("Server error. Please try again.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Login</h2>

        
        <input type="text" style={{ display: "none" }} />
        <input type="password" style={{ display: "none" }} />

        <form onSubmit={handleLogin} autoComplete="off">
          <input
            style={styles.input}
            type="text"
            name="login_user"
            placeholder="Username"
            value={username}
            readOnly={!unlock}
            autoComplete="off"
            onFocus={() => setUnlock(true)}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            name="login_pass"
            placeholder="Password"
            value={password}
            readOnly={!unlock}
            autoComplete="off"
            onFocus={() => setUnlock(true)}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={styles.button} type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
  },
  card: {
    background: "#fff",
    padding: "35px",
    width: "380px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginTop: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "24px",
    background: "#2e7d32",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Login;
