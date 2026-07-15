// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import App from "./App.jsx";
// import "./index.css";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </React.StrictMode>
// );


// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import App from "./App.jsx";
// import "./index.css";
// import { FontSizeProvider } from "./context/FontSizeContext.jsx";
// import { ScreenZoomProvider } from "./context/ScreenZoomContext.jsx";

// import { pdfjs } from "react-pdf";

// // PDF worker config (REQUIRED)
// pdfjs.GlobalWorkerOptions.workerSrc = new URL(
//   "pdfjs-dist/build/pdf.worker.min.js",
//   import.meta.url
// ).toString();

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <FontSizeProvider>
//       <ScreenZoomProvider>
//         <BrowserRouter>
//           <App />
//         </BrowserRouter>
//       </ScreenZoomProvider>
//     </FontSizeProvider>
//   </React.StrictMode>
// );


import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import "./i18n";

import { FontSizeProvider } from "./context/FontSizeContext.jsx";
import { ScreenZoomProvider } from "./context/ScreenZoomContext.jsx";

import { pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <FontSizeProvider>
      <ScreenZoomProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ScreenZoomProvider>
    </FontSizeProvider>
  </React.StrictMode>
);