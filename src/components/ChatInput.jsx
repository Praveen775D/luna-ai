// src/components/ChatInput.jsx

import { useEffect, useRef, useState } from "react";

import {
  FiPlus,
  FiMic,
  FiSend,
  FiX,
  FiPaperclip,
} from "react-icons/fi";

import UploadMenu from "./UploadMenu";

import "../styles/input.css";

export default function ChatInput({
  onSend,
  initialText = "",
}) {
  const [text, setText] = useState(initialText);

  const [attachment, setAttachment] = useState(null);

  const [openMenu, setOpenMenu] = useState(false);

  const [listening, setListening] = useState(false);

  const textareaRef = useRef(null);

  /* ==========================================
      EDIT MESSAGE SUPPORT
  ========================================== */

  useEffect(() => {
    setText(initialText);

    textareaRef.current?.focus();
  }, [initialText]);

  /* ==========================================
      SEND
  ========================================== */

  function send() {
    if (!text.trim() && !attachment) return;

    if (typeof onSend === "function") {
      onSend({
        text,
        attachment,
      });
    }

    setText("");
    setAttachment(null);
    setOpenMenu(false);

    textareaRef.current?.focus();
  }

  /* ==========================================
      ENTER
  ========================================== */

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  /* ==========================================
      IMAGE
  ========================================== */

  async function handleImage() {
    try {
      const image =
        await window.electronAPI.openImage();

      if (image) {
        setAttachment(image);
      }
    } catch (err) {
      console.error(err);
    }

    setOpenMenu(false);
  }

  /* ==========================================
      FILE
  ========================================== */

  async function handleFile() {
    try {
      const file =
        await window.electronAPI.openFile();

      if (file) {
        setAttachment(file);
      }
    } catch (err) {
      console.error(err);
    }

    setOpenMenu(false);
  }

  /* ==========================================
      FOLDER
  ========================================== */

  async function handleFolder() {
    try {
      const folder =
        await window.electronAPI.openFolder();

      if (folder) {
        setAttachment(folder);
      }
    } catch (err) {
      console.error(err);
    }

    setOpenMenu(false);
  }

  /* ==========================================
      SCREENSHOT
  ========================================== */

  async function handleScreenshot() {
    try {
      const shot =
        await window.electronAPI.takeScreenshot();

      if (shot) {
        setAttachment(shot);
      }
    } catch (err) {
      console.error(err);
    }

    setOpenMenu(false);
  }

  /* ==========================================
      CAMERA
  ========================================== */

  async function handleCamera() {
    alert("Camera support will be added in Electron.");

    setOpenMenu(false);
  }

  /* ==========================================
      SPEECH TO TEXT
  ========================================== */

  function startVoice() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.interimResults = true;

    recognition.continuous = false;

    setListening(true);

    recognition.start();

    recognition.onresult = (event) => {
      let transcript = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        transcript +=
          event.results[i][0].transcript;
      }

      setText(transcript);
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };
  }

  /* ==========================================
      DRAG & DROP
  ========================================== */

  function handleDrop(e) {
    e.preventDefault();

    const file = e.dataTransfer.files[0];

    if (!file) return;

    setAttachment({
      type: file.type.startsWith("image")
        ? "image"
        : "file",
      name: file.name,
      path: file.path,
    });
  }

  /* ==========================================
      PASTE IMAGE
  ========================================== */

  function handlePaste(e) {
    const items = e.clipboardData.items;

    for (const item of items) {
      if (item.type.startsWith("image")) {
        alert(
          "Clipboard image detected.\nSaving clipboard images will be implemented in Electron."
        );
      }
    }
  }

  return (
    <div
      className="inputWrapper"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      {openMenu && (
        <UploadMenu
          onImage={handleImage}
          onFile={handleFile}
          onFolder={handleFolder}
          onCamera={handleCamera}
          onScreenshot={handleScreenshot}
        />
      )}

      {attachment && (
        <div className="filePreview">
          <div className="previewLeft">
            {attachment.type === "image" && "🖼️"}

            {attachment.type === "file" && "📄"}

            {attachment.type === "folder" && "📁"}

            {attachment.type === "screenshot" && "📸"}

            <span>{attachment.name}</span>
          </div>

          <button
            className="removeAttachment"
            onClick={() => setAttachment(null)}
          >
            <FiX />
          </button>
        </div>
      )}

      <div className="chatInput">
        <button
          className="iconBtn"
          onClick={() => setOpenMenu(!openMenu)}
          title="Attachments"
        >
          <FiPlus />
        </button>

        <textarea
          ref={textareaRef}
          rows={1}
          placeholder="Ask Luna anything..."
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          onKeyDown={handleKey}
          onPaste={handlePaste}
        />

        {attachment && (
          <button
            className="iconBtn"
            title={attachment.name}
          >
            <FiPaperclip />
          </button>
        )}

        <button
          className={`iconBtn ${
            listening ? "activeMic" : ""
          }`}
          onClick={startVoice}
          title="Speech to Text"
        >
          <FiMic />
        </button>

        <button
          className="sendBtn"
          onClick={send}
          title="Send"
        >
          <FiSend />
        </button>
      </div>
    </div>
  );
}