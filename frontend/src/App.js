import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Landing from "./Landing";
import Register from "./Register";
import Login from "./Login";
import Questionnaire from "./Questionnaire";
import RiskResult from "./RiskResult";
import Predict from "./components/Predict";
import DiseaseInfo from "./DiseaseInfo";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/questionnaire" element={<Questionnaire />} />
        <Route path="/risk" element={<RiskResult />} />
        <Route path="/predict" element={<Predict />} />
        <Route path="/diseaseinfo" element={<DiseaseInfo />} />
      </Routes>
    </Router>
  );
}

export default App;