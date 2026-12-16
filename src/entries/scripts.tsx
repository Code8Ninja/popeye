import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { SiteLayout } from "../components/SiteLayout";
import { ScriptsPage } from "../pages/ScriptsPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteLayout page="scripts">
      <ScriptsPage />
    </SiteLayout>
  </StrictMode>
);
