import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import TideboundPage from "./TideboundPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TideboundPage />
  </StrictMode>
);
