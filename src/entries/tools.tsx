import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { SiteLayout } from "../components/SiteLayout";
import { ToolsPage } from "../pages/ToolsPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteLayout page="tools">
      <ToolsPage />
    </SiteLayout>
  </StrictMode>
);
