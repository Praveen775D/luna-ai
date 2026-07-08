// electron/database.js
import fs from "fs";
import path from "path";
import { app } from "electron";

const dbPath = path.join(app.getPath("userData"), "database.json");

function loadDB() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(
      dbPath,
      JSON.stringify(
        {
          conversations: [],
          messages: [],
        },
        null,
        2
      )
    );
  }

  return JSON.parse(fs.readFileSync(dbPath, "utf8"));
}

function saveDB(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

export function createConversation(title) {
  const db = loadDB();

  const id = Date.now();

  db.conversations.unshift({
    id,
    title,
    created_at: new Date().toISOString(),
  });

  saveDB(db);

  return id;
}

export function getConversations() {
  return loadDB().conversations;
}

export function saveMessage(conversationId, role, content) {
  const db = loadDB();

  db.messages.push({
    id: Date.now(),
    conversationId,
    role,
    content,
    created_at: new Date().toISOString(),
  });

  saveDB(db);
}

export function getMessages(conversationId) {
  return loadDB().messages.filter(
    (m) => m.conversationId === conversationId
  );
}

export function deleteConversation(conversationId) {
  const db = loadDB();

  db.conversations = db.conversations.filter(
    (c) => c.id !== conversationId
  );

  db.messages = db.messages.filter(
    (m) => m.conversationId !== conversationId
  );

  saveDB(db);
}