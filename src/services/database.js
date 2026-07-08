export async function saveMessage(role, content) {
  return window.electronAPI.saveMessage(role, content);
}

export async function loadMessages() {
  return window.electronAPI.getMessages();
}

export async function clearDatabase() {
  return window.electronAPI.clearMessages();
}