// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { ChatProvider } from "./context/ChatContext";

import "./styles/global.css";
import "./styles/sidebar.css";
import "./styles/header.css";
import "./styles/chat.css";
import "./styles/input.css";
import "./styles/theme.css";
import "./styles/animations.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ChatProvider>
      <App />
    </ChatProvider>
  </React.StrictMode>
);