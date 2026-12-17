import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Work from "./Work.jsx";
import AFH from "./AFH.jsx";
import "./global.css";

// One bundle, three pages: /work/ and /adult-family-homes/ (each prerendered to its own index.html), and everything
// else is the home page.
const Page = /\/work\/?$/.test(location.pathname) ? Work : /\/adult-family-homes\/?$/.test(location.pathname) ? AFH : App;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
