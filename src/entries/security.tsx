import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { SiteLayout } from "../components/SiteLayout";
import { SecurityPage } from "../pages/SecurityPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteLayout page="security">
      <SecurityPage />
    </SiteLayout>
  </StrictMode>
);
