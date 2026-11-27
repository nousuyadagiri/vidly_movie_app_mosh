import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import AppContext from "./AppContext";
import "./Global-styles.scss";
import { FunctionContextProvider } from './components/context/FunctionContext';


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppContext>
      <FunctionContextProvider>
        <App/>
      </FunctionContextProvider>
    </AppContext>
  </React.StrictMode>
);
