// src/services/conversation.js
export async function createConversation(title = "New Chat") {
  return await window.electronAPI.createConversation(title);
}

export async function getConversations() {
  return await window.electronAPI.getConversations();
}

export async function getMessages(conversationId) {
  return await window.electronAPI.getMessages(conversationId);
}

export async function saveConversationMessage(
  conversationId,
  role,
  content
) {
  return await window.electronAPI.saveMessage(
    conversationId,
    role,
    content
  );
}

export async function deleteConversation(conversationId) {
  return await window.electronAPI.deleteConversation(conversationId);
}