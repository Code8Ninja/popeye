import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { SiteLayout } from "../components/SiteLayout";
import { LearnPage } from "../pages/LearnPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteLayout page="learn">
      <LearnPage />
    </SiteLayout>
  </StrictMode>
);
