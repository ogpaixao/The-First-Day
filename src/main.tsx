import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./game/game.css";
import "./brand/brand.css";
import "./components/game/chapters.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
