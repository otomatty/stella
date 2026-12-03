import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Counter } from "../q01-counter/Counter.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Counter />
  </StrictMode>,
);
