import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1a2e",
            color: "#fffcf2",
            border: "1px solid #2a2a4a",
            fontFamily: "Outfit, sans-serif",
            fontSize: "14px",
          },
          success: { iconTheme: { primary: "#2cb67d", secondary: "#0f0e17" } },
          error: { iconTheme: { primary: "#e8613a", secondary: "#0f0e17" } },
        }}
      />
    </BrowserRouter>
  </StrictMode>,
);
