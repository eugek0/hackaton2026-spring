import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RootProvider } from "./providers";
import "./styles/index.css";
import "./styles/variables.css"
import "normalize.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RootProvider />
  </StrictMode>,
);
