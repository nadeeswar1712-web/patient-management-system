import React, { Suspense } from "react";
import ReactDOM             from "react-dom/client";
import { Provider }         from "react-redux";
import { BrowserRouter }    from "react-router-dom";
import store                from "./app/store";
import App                  from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
import "antd/dist/reset.css";

const AppLoader = () => (
  <div style={{
    display:        "flex",
    flexDirection:  "column",
    justifyContent: "center",
    alignItems:     "center",
    height:         "100vh",
    gap:            16,
    background:     "#eef4fc",
  }}>
    <div style={{ fontSize: 48 }}>🏥</div>
    <div style={{
      fontSize:   18,
      color:      "#1565c0",
      fontFamily: "Georgia, serif",
      fontWeight: 700,
    }}>
      Loading MediCare...
    </div>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  //<React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Suspense fallback={<AppLoader />}>
          <App />
        </Suspense>
      </BrowserRouter>
    </Provider>
  //</React.StrictMode>
);