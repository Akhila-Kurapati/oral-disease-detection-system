import React from "react";
import { useNavigate } from "react-router-dom";

function RiskResult() {
  const navigate = useNavigate();
  const data = JSON.parse(localStorage.getItem("risk_assessment"));

  if (!data) return <p>No data found</p>;

  const color =
    data.risk === "Low"
      ? "#2e7d32"
      : data.risk === "Medium"
      ? "#ed6c02"
      : "#d32f2f";

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Risk Assessment Result</h2>

        <h1 style={{ color }}>{data.risk} Risk</h1>

        <p>
          This risk level is based on lifestyle habits and symptoms provided.
        </p>

        <button style={styles.btn} onClick={() => navigate("/predict")}>
          Proceed to AI Prediction
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#fff",
    padding: "30px",
    width: "400px",
    borderRadius: "10px",
    textAlign: "center",
  },
  btn: {
    marginTop: "20px",
    padding: "12px",
    background: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
  },
};

export default RiskResult;
