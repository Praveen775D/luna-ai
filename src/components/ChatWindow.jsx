// src/components/ChatWindow.jsx

import { useEffect, useRef, useState } from "react";

import Welcome from "./Welcome";
import Message from "./Message";
import ChatInput from "./ChatInput";
import Loader from "./Loader";

import { useChat } from "../context/ChatContext";
import { askLuna } from "../services/ollama";
import { saveConversationMessage } from "../services/conversation";

export default function ChatWindow() {
  const {
    messages,
    addMessage,
    currentConversation,
  } = useChat();

  const bottomRef = useRef(null);

  const [loading, setLoading] = useState(false);

  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  /* =====================================
      SEND MESSAGE
  ===================================== */

  async function sendMessage(data) {
    const text =
      typeof data === "string"
        ? data
        : data?.text || "";

    const attachment =
      typeof data === "string"
        ? null
        : data?.attachment || null;

    if (!text.trim() && !attachment) return;

    if (!currentConversation) return;

    let userMessage = text;

    if (attachment) {
      userMessage += `

📎 ${attachment.name}`;
    }

    addMessage("user", userMessage);

    await saveConversationMessage(
      currentConversation,
      "user",
      userMessage
    );

    setLoading(true);

    try {
      const reply = await askLuna({
        text,
        attachment,
      });

      addMessage("assistant", reply);

      await saveConversationMessage(
        currentConversation,
        "assistant",
        reply
      );
    } catch (err) {
      console.error(err);

      const error =
        err.message ||
        "❌ Unable to connect to Ollama.";

      addMessage("assistant", error);

      await saveConversationMessage(
        currentConversation,
        "assistant",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  /* =====================================
      EDIT MESSAGE
  ===================================== */

  function handleEdit(content) {
    const cleaned = content.replace(/^📎.*$/gm, "").trim();

    setEditingText(cleaned);
  }

  /* =====================================
      REGENERATE
  ===================================== */

  async function regenerate() {
    const lastUser = [...messages]
      .reverse()
      .find((m) => m.role === "user");

    if (!lastUser) return;

    await sendMessage({
      text: lastUser.content.replace(/^📎.*$/gm, ""),
      attachment: null,
    });
  }

  return (
    <div className="chatWindow">
      <div className="messages">
        {messages.length === 0 ? (
          <Welcome />
        ) : (
          messages.map((msg) => (
            <Message
              key={msg.id}
              role={msg.role}
              content={msg.content}
              onEdit={handleEdit}
              onRegenerate={regenerate}
            />
          ))
        )}

        {loading && <Loader />}

        <div ref={bottomRef} />
      </div>

      <ChatInput
        onSend={sendMessage}
        initialText={editingText}
      />
    </div>
  );
}