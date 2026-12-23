import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import { caseStudies } from "./cases.js";
import "./index.css";

const page = document.body.dataset.page;
const caseId = document.body.dataset.case;
const study = caseId ? caseStudies[caseId] : null;

// The hero intro is a first-paint animation, so the class goes on before React
// renders anything. Reduced-motion readers get the same page without it.
if (page !== "case") {
  document.documentElement.classList.add("js-intro");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {study ? <CaseStudy study={study} /> : <App />}
  </React.StrictMode>
);
