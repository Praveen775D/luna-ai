// src/components/Message.jsx

import { useState } from "react";
import {
  FiCopy,
  FiCheck,
  FiEdit2,
  FiVolume2,
  FiSquare,
  FiRefreshCw,
} from "react-icons/fi";

export default function Message({
  role,
  content,
  onEdit,
  onRegenerate,
}) {
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  /* ==========================================
      COPY
  ========================================== */

  async function copyMessage() {
    try {
      if (window.electronAPI?.copy) {
        await window.electronAPI.copy(content);
      } else {
        await navigator.clipboard.writeText(content);
      }

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (err) {
      console.error(err);
    }
  }

  /* ==========================================
      EDIT
  ========================================== */

  function editMessage() {
    if (onEdit) {
      onEdit(content);
    }
  }

  /* ==========================================
      SPEAK
  ========================================== */

  function speak() {
    if (!("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(content);

    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setSpeaking(true);
    };

    utterance.onend = () => {
      setSpeaking(false);
    };

    speechSynthesis.speak(utterance);
  }

  function stopSpeaking() {
    speechSynthesis.cancel();
    setSpeaking(false);
  }

  /* ==========================================
      IMAGE PREVIEW
  ========================================== */

  const hasImage =
    content.includes(".png") ||
    content.includes(".jpg") ||
    content.includes(".jpeg") ||
    content.includes(".gif") ||
    content.includes(".webp");

  return (
    <div className={`message ${role}`}>
      {/* Avatar */}

      <div className="avatar">
        {role === "assistant" ? "🌙" : "👤"}
      </div>

      {/* Bubble */}

      <div className="bubble">
        {/* Image Preview */}

        {hasImage && (
          <div className="imageNotice">
            📷 Image attached
          </div>
        )}

        {/* Message */}

        <pre className="messageContent">
          {content}
        </pre>

        {/* Footer */}

        <div className="messageFooter">
          <span className="messageTime">
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>

          <div className="messageActions">
            {/* Edit */}

            {role === "user" && (
              <button
                className="msgBtn"
                onClick={editMessage}
                title="Edit"
              >
                <FiEdit2 />
              </button>
            )}

            {/* Copy */}

            <button
              className="msgBtn"
              onClick={copyMessage}
              title="Copy"
            >
              {copied ? <FiCheck /> : <FiCopy />}
            </button>

            {/* Speech */}

            {!speaking ? (
              <button
                className="msgBtn"
                onClick={speak}
                title="Read aloud"
              >
                <FiVolume2 />
              </button>
            ) : (
              <button
                className="msgBtn"
                onClick={stopSpeaking}
                title="Stop"
              >
                <FiSquare />
              </button>
            )}

            {/* Regenerate */}

            {role === "assistant" && (
              <button
                className="msgBtn"
                onClick={onRegenerate}
                title="Regenerate"
              >
                <FiRefreshCw />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}