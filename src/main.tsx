import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import FullStackResume from "./pages/FullStackResume";
import SeniorFrontendResume from "./pages/SeniorFrontendResume";
import TechLeadResume from "./pages/TechLeadResume";
import "./styles/index.css";

// Get the base path from vite config or default to empty string for local dev
const basePath = import.meta.env.BASE_URL || "";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={basePath}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<FullStackResume />} />
          <Route path="full-stack-resume" element={<FullStackResume />} />
          <Route
            path="senior-frontend-resume"
            element={<SeniorFrontendResume />}
          />
          <Route path="tech-lead-resume" element={<TechLeadResume />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
