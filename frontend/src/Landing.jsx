import React from "react";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>Oral Health Awareness App</h1>
        <p>Early detection & awareness system</p>

        <button style={styles.btn} onClick={() => navigate("/register")}>
          Register
        </button>

        <button
          style={{ ...styles.btn, background: "#2e7d32" }}
          onClick={() => navigate("/login")}
        >
          Login
        </button>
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
    padding: "40px",
    borderRadius: "10px",
    textAlign: "center",
    width: "400px",
  },
  btn: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    background: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Landing;
