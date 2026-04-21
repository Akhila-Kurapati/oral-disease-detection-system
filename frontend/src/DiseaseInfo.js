import { useLocation, useNavigate } from "react-router-dom";

function DiseaseInfo() {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state;

  
  if (!data) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>No Data Available ⚠️</h2>
        <button onClick={() => navigate("/predict")}>
          Go to Predict Page
        </button>
      </div>
    );
  }

  const diseaseDetails = {
    Calculus: {
      description: "Hardened plaque (tartar) on teeth that can lead to gum disease.",
      symptoms: "Yellow/brown deposits, bad breath, gum irritation",
      causes: "Poor oral hygiene, plaque buildup",
      treatment: "Professional dental cleaning (scaling)",
    },
    Dental_Caries: {
      description: "Tooth decay caused by bacterial damage to enamel.",
      symptoms: "Tooth pain, holes, sensitivity",
      causes: "Sugar, bacteria, poor brushing",
      treatment: "Fillings, root canal in severe cases",
    },
    Gingivitis: {
      description: "Mild gum disease causing inflammation.",
      symptoms: "Red, swollen gums, bleeding",
      causes: "Plaque accumulation",
      treatment: "Brushing, flossing, dental cleaning",
    },
    Healthy: {
      description: "No visible signs of oral disease.",
      symptoms: "Pink gums, clean teeth, no pain",
      causes: "Good oral hygiene",
      treatment: "Maintain regular brushing and dental checkups",
    },
    Hypodontia: {
      description: "Congenital condition where one or more teeth are missing.",
      symptoms: "Missing teeth, spacing issues",
      causes: "Genetic factors",
      treatment: "Braces, implants, dentures",
    },
    Leukoplakia: {
      description: "White patches in the mouth that may become cancerous.",
      symptoms: "White thick patches, no pain initially",
      causes: "Tobacco, alcohol",
      treatment: "Stop habits, biopsy if needed",
    },
    Mouth_Ulcer: {
      description: "Painful sores inside the mouth.",
      symptoms: "Small painful lesions, burning sensation",
      causes: "Stress, injury, vitamin deficiency",
      treatment: "Topical gels, avoid spicy food",
    },
    Oral_Lichen: {
      description: "Chronic inflammatory condition (Lichen Planus).",
      symptoms: "White lacy patches, ulcers, discomfort",
      causes: "Autoimmune disorder",
      treatment: "Steroids, immune therapy",
    },
    Oral_Thrush: {
      description: "Fungal infection caused by Candida.",
      symptoms: "White creamy patches, pain",
      causes: "Weak immunity, antibiotics",
      treatment: "Antifungal medication",
    },
    Sub_Mucosal_Fibrosis: {
      description: "Chronic disease causing stiffness of oral tissues.",
      symptoms: "Reduced mouth opening, burning sensation",
      causes: "Areca nut chewing",
      treatment: "Stop habits, physiotherapy",
    },
    Tooth_discoloration: {
      description: "Change in tooth color due to stains or internal factors.",
      symptoms: "Yellow, brown stains",
      causes: "Smoking, coffee, aging",
      treatment: "Teeth whitening, cleaning",
    },
  };

  const disease = data.disease || data.prediction;
  const details = diseaseDetails[disease];

  
  const isCancer =
    data.prediction?.toLowerCase() === "cancer";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #fef3c7, #fee2e2)",
        padding: "40px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "16px",
          width: "600px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Disease Information</h2>

        <h3 style={{ color: "#dc2626", textAlign: "center" }}>
          {disease}
        </h3>

       
        <p>
          <b>Status:</b>{" "}
          <span style={{ color: isCancer ? "red" : "green" }}>
            {data.prediction}
          </span>
        </p>

        <p>
          <b>Confidence:</b>{" "}
          {data.confidence ? data.confidence.toFixed(2) : "N/A"}%
        </p>

        
        {details ? (
          <>
            <hr />
            <p><b>Description:</b> {details.description}</p>
            <p><b>Symptoms:</b> {details.symptoms}</p>
            <p><b>Causes:</b> {details.causes}</p>
            <p><b>Treatment:</b> {details.treatment}</p>
          </>
        ) : (
          <p>No detailed info available.</p>
        )}

        
        {isCancer && (
          <div
            style={{
              marginTop: "25px",
              padding: "15px",
              background: "#fee2e2",
              borderRadius: "10px",
              border: "1px solid #fca5a5",
            }}
          >
            <h3 style={{ color: "#b91c1c" }}>⚠️ Oral Cancer Awareness</h3>

            <p><b>What is Oral Cancer?</b><br />
              Oral cancer is a serious disease involving abnormal cell growth in the mouth.
            </p>

            <p><b>Warning Signs:</b><br />
              • Non-healing ulcers<br />
              • Persistent pain or swelling<br />
              • Difficulty swallowing<br />
              • Red/white patches
            </p>

            <p><b>Risk Factors:</b><br />
              • Tobacco use<br />
              • Alcohol consumption<br />
              • HPV infection<br />
              • Poor oral hygiene
            </p>

            <p><b>What to Do:</b><br />
              👉 Consult a doctor immediately<br />
              👉 Early detection saves lives<br />
              👉 Avoid tobacco/alcohol
            </p>
          </div>
        )}

        
        <button
          onClick={() => navigate("/predict")}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            background: "#4f46e5",
            color: "white",
            cursor: "pointer",
          }}
        >
          ⬅ Back to Prediction
        </button>
      </div>
    </div>
  );
}

export default DiseaseInfo;