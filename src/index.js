// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Root from "./root";
import "bootstrap/dist/css/bootstrap.min.css";
import "aos/dist/aos.css";
import "./index.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // needed for accordion/dropdown


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
   <HelmetProvider> 
  <React.StrictMode>
    <BrowserRouter>
      <Root />
    </BrowserRouter>
  </React.StrictMode>
  </HelmetProvider>
);
