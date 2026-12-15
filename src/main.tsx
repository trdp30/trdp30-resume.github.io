import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import App from "./pages/App";
import AppMorphic from "./pages/AppMorphic";
import ArcanaResume from "./pages/ArcanaResume";
import AvomaResume from "./pages/AvomaResume";
import FAANGResume from "./pages/FAANGResume";
import FullStackResume from "./pages/FullStackResume";
import FullStackDeveloperResume from "./pages/FullStackDeveloperResume";
import GEHealthcareResume from "./pages/GEHealthcareResume";
import SrFullStackResume from "./pages/SrFullStackResume";
import UstReactResume from "./pages/UstReactResume";
import DkvFrontendResume from "./pages/DkvFrontendResume";
import RemoteFullStackResume from "./pages/RemoteFullStackResume";
import AffirmFrontendResume from "./pages/AffirmFrontendResume";
import InterosFrontendResume from "./pages/InterosFrontendResume";
import FoundingEngineerResume from "./pages/FoundingEngineerResume";
import TechLeadResume from "./pages/TechLeadResume";
import QuickhyreResume from "./pages/QuickhyreResume";
import AITrainingFullStackResume from "./pages/AITrainingFullStackResume";
import CreditSeaResume from "./pages/CreditSeaResume";
import JJMResume from "./pages/JJMResume";
import LightResume from "./pages/LightResume";
import PortfolioAnswer from "./pages/PortfolioAnswer";
import SeniorFrontendResume from "./pages/SeniorFrontendResume";
import StaffEngineerResume from "./pages/StaffEngineerResume";
import StaffEngineerResumeLite from "./pages/StaffEngineerResumeLite";
import StaffEngineerResumeDev from "./pages/StaffEngineerResumeDev";
import StaffEngineerResumeEditor from "./pages/StaffEngineerResumeEditor";
import XAIResume from "./pages/XAIResume";
import "./styles/index.css";

// Get the base path from vite config or default to empty string for local dev
const basePath = import.meta.env.BASE_URL || "";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={basePath}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<FoundingEngineerResume />} />
          <Route path="default-resume" element={<App />} />
          <Route path="morphic" element={<AppMorphic />} />
          <Route path="x-ai-resume" element={<XAIResume />} />
          <Route path="avoma-resume" element={<AvomaResume />} />
          <Route path="arcana-resume" element={<ArcanaResume />} />
          <Route path="faang-resume" element={<FAANGResume />} />
          <Route path="full-stack-resume" element={<FullStackResume />} />
          <Route
            path="full-stack-developer-resume"
            element={<FullStackDeveloperResume />}
          />
          <Route
            path="senior-frontend-resume"
            element={<SeniorFrontendResume />}
          />
          <Route path="sr-full-stack-resume" element={<SrFullStackResume />} />
          <Route path="ust-react-resume" element={<UstReactResume />} />
          <Route path="dkv-frontend-resume" element={<DkvFrontendResume />} />
          <Route path="remote-full-stack-resume" element={<RemoteFullStackResume />} />
          <Route path="affirm-frontend-resume" element={<AffirmFrontendResume />} />
          <Route path="interos-frontend-resume" element={<InterosFrontendResume />} />
          <Route path="founding-engineer-resume" element={<FoundingEngineerResume />} />
          <Route path="tech-lead-resume" element={<TechLeadResume />} />
          <Route path="quickhyre-resume" element={<QuickhyreResume />} />
          <Route
            path="ai-training-fullstack-resume"
            element={<AITrainingFullStackResume />}
          />
          <Route path="creditsea-resume" element={<CreditSeaResume />} />
          <Route path="ge-healthcare-resume" element={<GEHealthcareResume />} />
          <Route path="jjm-resume" element={<JJMResume />} />
          <Route
            path="staff-engineer-resume"
            element={<StaffEngineerResume />}
          />
          <Route
            path="staff-engineer-lite"
            element={<StaffEngineerResumeLite />}
          />
          <Route
            path="staff-engineer-dev"
            element={<StaffEngineerResumeDev />}
          />
          <Route
            path="staff-engineer-editor"
            element={<StaffEngineerResumeEditor />}
          />
          <Route path="light-resume" element={<LightResume />} />
          <Route path="portfolio" element={<PortfolioAnswer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
