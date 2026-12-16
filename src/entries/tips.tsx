import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { SiteLayout } from "../components/SiteLayout";
import { TipsPage } from "../pages/TipsPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteLayout page="tips">
      <TipsPage />
    </SiteLayout>
  </StrictMode>
);
