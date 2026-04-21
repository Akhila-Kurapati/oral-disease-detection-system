import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Predict() {

  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const handlePredict = async () => {

    if (!file) {
      alert("Please upload an oral image");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {

      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }

    } catch {
      setError("Server error. Please try again.");
    }

    setLoading(false);
  };

  return (

    <div style={styles.page}>

      {/* TOP BAR */}
      <div style={styles.topBar}>
        <h2>AI Oral Cancer & Disease Detection</h2>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div style={styles.container}>

        {/* PREDICTION CARD */}
        <div style={styles.card}>

          <h3>Prediction System</h3>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            style={styles.input}
          />

          <button style={styles.button} onClick={handlePredict}>
            {loading ? "Analyzing..." : "Predict"}
          </button>

          {error && <p style={styles.error}>{error}</p>}

          {/* MODEL COMPARISON RESULT */}
          {result && (

            <div style={styles.resultBox}>

              <h3>Model Comparison</h3>

              <table style={styles.table}>

                <thead>
                  <tr>
                    <th>Model</th>
                    <th>Status</th>
                    <th>Disease</th>
                    <th>Category</th>
                    <th>Confidence</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>DenseNet169</td>
                    <td>{result.DenseNet_Result.status}</td>
                    <td>{result.DenseNet_Result.disease}</td>
                    <td>{result.DenseNet_Result.sub_class}</td>
                    <td>{result.DenseNet_Result.confidence}%</td>
                  </tr>

                  <tr>
                    <td>CNN</td>
                    <td>{result.CNN_Result.status}</td>
                    <td>{result.CNN_Result.disease}</td>
                    <td>{result.CNN_Result.sub_class}</td>
                    <td>{result.CNN_Result.confidence}%</td>
                  </tr>

                </tbody>

              </table>

              <p style={styles.note}>
                ⚠ Awareness only — not a medical diagnosis.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

const styles = {

  page:{
    minHeight:"100vh",
    background:"#f4f6f8",
    padding:"20px"
  },

  topBar:{
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    marginBottom:"20px"
  },

  logoutBtn:{
    padding:"8px 14px",
    background:"#d32f2f",
    color:"#fff",
    border:"none",
    borderRadius:"6px",
    cursor:"pointer"
  },

  container:{
    display:"flex",
    justifyContent:"center"
  },

  card:{
    background:"#fff",
    padding:"30px",
    width:"500px",
    borderRadius:"12px",
    boxShadow:"0 6px 16px rgba(0,0,0,0.1)"
  },

  input:{
    marginTop:"15px"
  },

  button:{
    width:"100%",
    padding:"12px",
    marginTop:"20px",
    background:"#1976d2",
    color:"#fff",
    border:"none",
    borderRadius:"8px",
    cursor:"pointer"
  },

  resultBox:{
    marginTop:"25px",
    padding:"20px",
    background:"#f9f9f9",
    borderRadius:"8px"
  },

  table:{
    width:"100%",
    borderCollapse:"collapse",
    marginTop:"15px"
  },

  error:{
    color:"#d32f2f",
    marginTop:"15px"
  },

  note:{
    marginTop:"10px",
    fontSize:"13px",
    color:"#555"
  }

};

export default Predict;