// src/context/ChatContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

import {
  createConversation,
  getConversations,
  getMessages,
} from "../services/conversation";

const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useState([]);

  const [currentConversation, setCurrentConversation] = useState(null);

  const [messages, setMessages] = useState([]);

  /* ===================================
      Load Conversations on Startup
  ==================================== */

  useEffect(() => {
    loadConversations();
  }, []);

  async function loadConversations() {
    const data = await getConversations();

    setConversations(data);

    if (data.length > 0) {
      openConversation(data[0].id);
    }
  }

  /* ===================================
      Open Conversation
  ==================================== */

  async function openConversation(conversationId) {
    setCurrentConversation(conversationId);

    const history = await getMessages(conversationId);

    setMessages(history);
  }

  /* ===================================
      Create New Conversation
  ==================================== */

  async function newConversation() {
    const id = await createConversation("New Chat");

    await loadConversations();

    openConversation(id);
  }

  /* ===================================
      Add Message
  ==================================== */

  function addMessage(role, content) {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        role,
        content,
      },
    ]);
  }

  /* ===================================
      Clear Current Chat
  ==================================== */

  function clearChat() {
    setMessages([]);
  }

  return (
    <ChatContext.Provider
      value={{
        conversations,
        currentConversation,
        messages,

        setMessages,

        addMessage,

        clearChat,

        openConversation,

        newConversation,

        loadConversations,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}