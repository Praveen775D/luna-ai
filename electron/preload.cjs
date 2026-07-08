// electron/preload.cjs

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  /* ==========================================================
      AI
  ========================================================== */

  askLuna(payload) {
    return ipcRenderer.invoke("ollama:chat", payload);
  },

  /* ==========================================================
      Conversations
  ========================================================== */

  createConversation(title) {
    return ipcRenderer.invoke("conversation:create", title);
  },

  getConversations() {
    return ipcRenderer.invoke("conversation:list");
  },

  getMessages(id) {
    return ipcRenderer.invoke("conversation:messages", id);
  },

  saveMessage(conversationId, role, content) {
    return ipcRenderer.invoke(
      "conversation:save",
      conversationId,
      role,
      content
    );
  },

  deleteConversation(id) {
    return ipcRenderer.invoke("conversation:delete", id);
  },

  /* ==========================================================
      Uploads
  ========================================================== */

  openImage() {
    return ipcRenderer.invoke("dialog:openImage");
  },

  openFile() {
    return ipcRenderer.invoke("dialog:openFile");
  },

  openFolder() {
    return ipcRenderer.invoke("dialog:openFolder");
  },

  takeScreenshot() {
    return ipcRenderer.invoke("dialog:screenshot");
  },

  captureCamera() {
    return ipcRenderer.invoke("camera:capture");
  },

  /* ==========================================================
      Clipboard
  ========================================================== */

  copy(text) {
    return ipcRenderer.invoke("clipboard:copy", text);
  },

  /* ==========================================================
      Desktop Tasks
  ========================================================== */

  launchApp(appName) {
    return ipcRenderer.invoke("desktop:launchApp", appName);
  },

  searchFiles(query) {
    return ipcRenderer.invoke("desktop:searchFiles", query);
  },

  renameFile(oldPath, newPath) {
    return ipcRenderer.invoke(
      "desktop:renameFile",
      oldPath,
      newPath
    );
  },

  createNote(title, content) {
    return ipcRenderer.invoke(
      "desktop:createNote",
      title,
      content
    );
  },

  /* ==========================================================
      Memory
  ========================================================== */

  getMemory() {
    return ipcRenderer.invoke("memory:get");
  },

  saveMemory(memory) {
    return ipcRenderer.invoke("memory:save", memory);
  },

  deleteMemory(id) {
    return ipcRenderer.invoke("memory:delete", id);
  },

  /* ==========================================================
      Settings
  ========================================================== */

  getSettings() {
    return ipcRenderer.invoke("settings:get");
  },

  saveSettings(settings) {
    return ipcRenderer.invoke(
      "settings:save",
      settings
    );
  },

  /* ==========================================================
      Permissions
  ========================================================== */

  requestPermission(permission) {
    return ipcRenderer.invoke(
      "permission:request",
      permission
    );
  },

  /* ==========================================================
      Voice
  ========================================================== */

  speak(text) {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
    }
  },

  stopSpeaking() {
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
    }
  },

  startSpeechRecognition(callback) {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      return null;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      callback(event.results[0][0].transcript);
    };

    recognition.start();

    return recognition;
  }
});