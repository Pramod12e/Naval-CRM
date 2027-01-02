import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { LeadProvider } from "./context/LeadContext.jsx";
import { ClientProvider } from "./context/ClientContext.jsx";
import { QuotationProvider } from "./context/QuotationContext.jsx";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ClientProvider>
        <QuotationProvider>
          <LeadProvider><App /></LeadProvider>
        </QuotationProvider>
      </ClientProvider>
    </BrowserRouter>
  </StrictMode>,
);
