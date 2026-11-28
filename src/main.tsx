import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import SetupRequired from "./components/SetupRequired";
import { isSupabaseConfigured } from "./lib/supabase";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {import.meta.env.PROD && !isSupabaseConfigured ? (
      <SetupRequired />
    ) : (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )}
  </StrictMode>
);
