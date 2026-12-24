import React from "react";
import { LazyMotion } from "framer-motion";
import ReactDOM from "react-dom/client";
import App from "./App";
import { LanguageProvider } from "./i18n/LanguageProvider";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* Components use the light `m` element; the animation features arrive as
        their own chunk right after the first paint. `strict` makes a stray
        full `motion` import (which would pull everything back in) an error. */}
    <LazyMotion features={() => import("./utils/motionFeatures").then((mod) => mod.default)} strict>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </LazyMotion>
  </React.StrictMode>
);
