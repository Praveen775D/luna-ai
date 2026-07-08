// electron/main.js
import * as pdf from "pdf-parse";
import mammoth from "mammoth";
import XLSX from "xlsx";
import {
  app,
  BrowserWindow,
  ipcMain,
  dialog,
  clipboard,
} from "electron";

import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import axios from "axios";

import {
  createConversation,
  getConversations,
  getMessages,
  saveMessage,
  deleteConversation,
} from "./database.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = !app.isPackaged;

/* ==========================================================
    HELPERS
========================================================== */

function fileToBase64(filePath) {
  const buffer = fs.readFileSync(filePath);
  return buffer.toString("base64");
}

function readTextFile(filePath) {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch {
    return "";
  }
}

/* ==========================================================
   OLLAMA CHAT
========================================================== */

ipcMain.handle("ollama:chat", async (_, payload) => {
  try {
    let model = "llama3:latest";
    let messages = [];

    //--------------------------------------------------
    // SIMPLE TEXT
    //--------------------------------------------------

    if (typeof payload === "string") {
      messages.push({
        role: "user",
        content: payload,
      });
    }

    //--------------------------------------------------
    // OBJECT FROM CHATINPUT
    //--------------------------------------------------

    else {
      const text = payload.text || "";
      const attachment = payload.attachment || null;

      //------------------------------------------------
      // IMAGE
      //------------------------------------------------

      if (attachment && attachment.type === "image") {
        model = "llama3.2-vision:latest";

        const image = fs.readFileSync(attachment.path).toString("base64");

        messages.push({
          role: "user",
          content:
            text.trim() !== ""
              ? text
              : "Describe this image in detail.",
          images: [image],
        });
      }

      //------------------------------------------------
      // NORMAL FILE
      //------------------------------------------------

      else if (attachment && attachment.type === "file") {
        const ext = path.extname(attachment.path).toLowerCase();

        let prompt = text;

        // Text based files only
        if (
          [
            ".txt",
            ".js",
            ".jsx",
            ".ts",
            ".tsx",
            ".json",
            ".css",
            ".html",
            ".md",
          ].includes(ext)
        ) {
          const fileContent = fs.readFileSync(
            attachment.path,
            "utf8"
          );

          prompt += `

File Name:
${attachment.name}

File Content:

${fileContent}
`;
        } else {
          prompt += `

The user uploaded this file:

${attachment.name}

Location:
${attachment.path}

The file format cannot be read directly.
`;
        }

        messages.push({
          role: "user",
          content: prompt,
        });
      }

      //------------------------------------------------
      // FOLDER
      //------------------------------------------------

      else if (attachment && attachment.type === "folder") {
        const files = fs.readdirSync(attachment.path);

        messages.push({
          role: "user",
          content: `
${text}

Folder:

${attachment.name}

Contains:

${files.join("\n")}
`,
        });
      }

      /* ---------- NORMAL ---------- */

      else {

        messages.push({
          role: "user",
          content: text,
        });

      }

    }

    /* -------------------------------
       OLLAMA REQUEST
    -------------------------------- */

    const response = await axios.post(
      "http://127.0.0.1:11434/api/chat",
      {
        model,
        stream: false,
        messages,
      },
      {
        timeout: 300000,
      }
    );

    return response.data.message.content;
  } catch (err) {
    console.error(
      "OLLAMA ERROR:",
      err.response?.data || err.message
    );

    throw new Error(
      err.response?.data?.error || err.message
    );
  }
});
/* ==========================================================
    CONVERSATIONS
========================================================== */

ipcMain.handle("conversation:create", (_, title) => {
  return createConversation(title);
});

ipcMain.handle("conversation:list", () => {
  return getConversations();
});

ipcMain.handle("conversation:messages", (_, conversationId) => {
  return getMessages(conversationId);
});

ipcMain.handle(
  "conversation:save",
  (_, conversationId, role, content) => {
    saveMessage(
      conversationId,
      role,
      content
    );

    return true;
  }
);

ipcMain.handle(
  "conversation:delete",
  (_, conversationId) => {
    deleteConversation(conversationId);

    return true;
  }
);

/* ==========================================================
    IMAGE PICKER
========================================================== */

ipcMain.handle(
  "dialog:openImage",
  async () => {

    const result =
      await dialog.showOpenDialog({

        title: "Select Image",

        properties: ["openFile"],

        filters: [
          {
            name: "Images",
            extensions: [
              "png",
              "jpg",
              "jpeg",
              "gif",
              "bmp",
              "webp"
            ]
          }
        ]

      });

    if (result.canceled) {

      return null;

    }

    return {

      type: "image",

      name: path.basename(
        result.filePaths[0]
      ),

      path: result.filePaths[0]

    };

  }
);

/* ==========================================================
    FILE PICKER
========================================================== */

ipcMain.handle(
  "dialog:openFile",
  async () => {

    const result =
      await dialog.showOpenDialog({

        title: "Select File",

        properties: ["openFile"]

      });

    if (result.canceled) {

      return null;

    }

    const filePath =
      result.filePaths[0];

    return {

      type: "file",

      name: path.basename(filePath),

      path: filePath,

      size:
        fs.statSync(filePath).size

    };

  }
);

/* ==========================================================
    FOLDER PICKER
========================================================== */

ipcMain.handle(
  "dialog:openFolder",
  async () => {

    const result =
      await dialog.showOpenDialog({

        title: "Select Folder",

        properties: [
          "openDirectory"
        ]

      });

    if (result.canceled) {

      return null;

    }

    const folder =
      result.filePaths[0];

    const files =
      fs.readdirSync(folder);

    return {

      type: "folder",

      name: path.basename(folder),

      path: folder,

      files

    };

  }
);

/* ==========================================================
    SCREENSHOT
========================================================== */

ipcMain.handle(
  "dialog:screenshot",
  async () => {

    return {

      type: "screenshot",

      name: "Screenshot",

      path: null

    };

  }
);

/* ==========================================================
    CLIPBOARD
========================================================== */

ipcMain.handle("clipboard:copy", (_, text) => {

  clipboard.writeText(text);

  return true;

});

/* ==========================================================
    CAMERA
========================================================== */
/*
Camera is handled in the React renderer using
navigator.mediaDevices.getUserMedia().

Electron only exposes this placeholder.
*/

ipcMain.handle("camera:capture", async () => {

  return {
    success: true
  };

});

/* ==========================================================
    WINDOW
========================================================== */

function createWindow() {

  const win = new BrowserWindow({

    width: 1450,

    height: 900,

    minWidth: 1200,

    minHeight: 750,

    title: "🌙 Luna AI",

    autoHideMenuBar: true,

    backgroundColor: "#202123",

    webPreferences: {

      preload: path.join(
        __dirname,
        "preload.cjs"
      ),

      contextIsolation: true,

      nodeIntegration: false,

      sandbox: false,

    },

  });

  if (isDev) {

    win.loadURL(
      "http://localhost:5173"
    );

    win.webContents.openDevTools();

  } else {

    win.loadFile(

      path.join(
        __dirname,
        "../dist/index.html"
      )

    );

  }

  win.webContents.on(

    "did-finish-load",

    () => {

      console.log(
        "✅ Luna AI Loaded"
      );

    }

  );

}
/* ==========================================================
    APP EVENTS
========================================================== */

app.whenReady().then(() => {

  createWindow();

  app.on(

    "activate",

    () => {

      if (

        BrowserWindow.getAllWindows().length === 0

      ) {

        createWindow();

      }

    }

  );

});

app.on(

  "window-all-closed",

  () => {

    if (

      process.platform !== "darwin"

    ) {

      app.quit();

    }

  }

);

app.on(

  "before-quit",

  () => {

    console.log(
      "Closing Luna AI..."
    );

  }

);

process.on(

  "uncaughtException",

  (err) => {

    console.error(
      "Uncaught Exception:",
      err
    );

  }

);

process.on(

  "unhandledRejection",

  (err) => {

    console.error(
      "Unhandled Promise:",
      err
    );

  }

);