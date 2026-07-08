// src/layout/MainLayout.jsx

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ChatWindow from "../components/ChatWindow";

import "../styles/global.css";

export default function MainLayout() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="center">
        <Header />

        <ChatWindow />
      </div>
    </div>
  );
}