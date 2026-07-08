import sqlite3 from "sqlite3";

sqlite3.verbose();

const db = new sqlite3.Database("luna.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS chats(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT,
      content TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

export default db;