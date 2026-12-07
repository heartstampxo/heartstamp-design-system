
  import { createRoot } from "react-dom/client";
  import App from "./app/App";
  import "./styles/index.css";
  import { configureUsage } from "./usage";
  import { startDocsTracking } from "./app/docs-tracking";

  // The docs site shows every component, which would drown out real usage
  configureUsage({ enabled: false });
  // Page views and copies on the docs, for the health dashboard
  startDocsTracking();

  createRoot(document.getElementById("root")!).render(<App />);
  