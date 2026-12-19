import React from "react";
import { createRoot } from "react-dom/client";

import { App } from "./app/App";
import "@radishintelligence/radish-ui-tokens/tokens.css";
import "@radishintelligence/radish-ui-react/styles.css";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/home-v2.css";
import "./styles/project-v2.css";
import "./styles/about-v2.css";
import "./styles/mascot-v2.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
