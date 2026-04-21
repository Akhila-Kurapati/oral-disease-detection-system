import { useState } from "react";
import { Bar } from "react-chartjs-2";
import { useNavigate } from "react-router-dom";
import "chart.js/auto";

function Predict() {
  const [file, setFile] = useState(null); 
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("result");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
    }
  };

  
  const handlePredict = async () => {
    if (!file) {
      alert("Please upload an image first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("API RESPONSE:", data);

      setResult(data);

    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    } finally {
      setLoading(false);
    }
  };

  
  const finalData = result?.final || result;

  const safeValue = (val) => {
    return val !== undefined ? Number(val).toFixed(2) : "N/A";
  };

  const chartData = result && {
    labels: ["CNN", "DenseNet"],
    datasets: [
      {
        label: "Confidence (%)",
        data: [
          result.cnn?.confidence || 0,
          result.densenet?.confidence || 0,
        ],
      },
    ],
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #dbeafe, #ede9fe)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "16px",
          width: "520px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        {/* HEADER WITH LOGOUT */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>AI Oral Cancer Detection</h2>

          <button
            onClick={handleLogout}
            style={{
              padding: "6px 12px",
              background: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>

        {/* Upload */}
        <label
          style={{
            display: "block",
            border: "2px dashed #ccc",
            padding: "20px",
            borderRadius: "12px",
            cursor: "pointer",
            marginBottom: "15px",
          }}
        >
          Click to Upload Image
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </label>

        {/* Preview */}
        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{
              width: "200px",
              borderRadius: "10px",
              margin: "15px 0",
            }}
          />
        )}

        {/* Predict */}
        <button
          onClick={handlePredict}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            background: "linear-gradient(to right, #4f46e5, #7c3aed)",
            color: "white",
            cursor: "pointer",
          }}
        >
          {loading ? "Predicting..." : "Predict"}
        </button>

        {loading && <p>Processing image...</p>}

        {/* Results */}
        {result && (
          <>
            <div style={{ marginTop: "20px" }}>
              <button onClick={() => setActiveTab("result")}>Result</button>
              <button onClick={() => setActiveTab("compare")}>Compare</button>
            </div>

            {activeTab === "result" && (
              <div>
                <h3>Final Prediction</h3>
                <p>Status: {finalData?.prediction || "N/A"}</p>
                <p>Disease: {finalData?.disease || finalData?.prediction || "N/A"}</p>
                <p>Sub-class: {finalData?.sub_class || "N/A"}</p>
                <p>Confidence: {safeValue(finalData?.confidence)}%</p>
              </div>
            )}

            {activeTab === "compare" && (
              <div>
                <h3>Model Comparison</h3>
                <p>CNN: {safeValue(result.cnn?.confidence)}%</p>
                <p>DenseNet: {safeValue(result.densenet?.confidence)}%</p>
                {chartData && <Bar data={chartData} />}
              </div>
            )}

            {/* Navigate */}
            <button
              onClick={() => {
                if (!finalData) {
                  alert("No prediction data available");
                  return;
                }

                navigate("/diseaseinfo", { state: finalData });
              }}
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                background: "#10b981",
                color: "white",
                cursor: "pointer",
              }}
            >
              View Disease Info →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Predict;