// src/services/ollama.js

export async function askLuna(data) {
  try {
    if (!window.electronAPI) {
      throw new Error("Electron API not found.");
    }

    const response = await window.electronAPI.askLuna(data);

    return response;
  } catch (error) {
    console.error("askLuna Error:", error);

    return "❌ Unable to connect to Ollama.";
  }
}