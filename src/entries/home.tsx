import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { SiteLayout } from "../components/SiteLayout";
import { HomePage } from "../pages/HomePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteLayout page="home">
      <HomePage />
    </SiteLayout>
  </StrictMode>
);
