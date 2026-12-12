import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { AuthActionProvider } from "@authaction/web-sdk/react";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthActionProvider
      domain={import.meta.env.REACT_APP_AUTHACTION_TENANT_DOMAIN}
      clientId={import.meta.env.REACT_APP_AUTHACTION_CLIENT_ID}
      redirectUri={import.meta.env.REACT_APP_AUTHACTION_REDIRECT_URI}
      postLogoutRedirectUri={import.meta.env.REACT_APP_AUTHACTION_LOGOUT_REDIRECT_URI}
      cacheLocation="localstorage"
    >
      <App />
    </AuthActionProvider>
  </React.StrictMode>
);

