import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { SiteLayout } from "../components/SiteLayout";
import { AboutPage } from "../pages/AboutPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteLayout page="about">
      <AboutPage />
    </SiteLayout>
  </StrictMode>
);
