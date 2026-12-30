import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Content } from "./content/content.tsx";
import { App } from "./ui/app.tsx";
import "./ui/style.css";

function AppComposition() {
  return (
    <App content={<Content />} />
  );
}

createRoot(document.getElementById("root") ?? (() => { throw new Error("Missing application root"); })()).render(
  <StrictMode>
    <AppComposition />
  </StrictMode>,
);
