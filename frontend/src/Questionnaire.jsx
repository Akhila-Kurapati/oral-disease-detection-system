import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Questionnaire() {
  const navigate = useNavigate();

  const [answers, setAnswers] = useState({
    tobacco: "",
    alcohol: "",
    ulcer: "",
    pain: "",
    bleeding: "",
  });

  const handleChange = (e) => {
    setAnswers({ ...answers, [e.target.name]: e.target.value });
  };

  const calculateRisk = () => {
    let score = 0;

    Object.values(answers).forEach((v) => {
      if (v === "yes") score += 1;
    });

    if (score <= 1) return "Low";
    if (score <= 3) return "Medium";
    return "High";
  };

  const handleSubmit = () => {
    if (Object.values(answers).includes("")) {
      alert("Please answer all questions");
      return;
    }

    const risk = calculateRisk();

    localStorage.setItem(
      "risk_assessment",
      JSON.stringify({ ...answers, risk })
    );

    navigate("/risk");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Oral Health Questionnaire</h2>

        {[
          ["tobacco", "Do you use tobacco?"],
          ["alcohol", "Do you consume alcohol daily?"],
          ["ulcer", "Do you have mouth ulcers more than 2 weeks?"],
          ["pain", "Do you experience mouth pain?"],
          ["bleeding", "Do you have gum bleeding?"],
        ].map(([name, label]) => (
          <div key={name} style={styles.q}>
            <p>{label}</p>
            <select name={name} onChange={handleChange}>
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        ))}

        <button style={styles.btn} onClick={handleSubmit}>
          Assess Risk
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
    width: "450px",
    borderRadius: "10px",
  },
  q: { marginBottom: "15px" },
  btn: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    background: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
  },
};

export default Questionnaire;
