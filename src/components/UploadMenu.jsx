// src/components/UploadMenu.jsx

import {
  FiImage,
  FiFile,
  FiFolder,
  FiCamera,
  FiMonitor
} from "react-icons/fi";

import "../styles/upload.css";

export default function UploadMenu({

  onImage,

  onFile,

  onFolder,

  onCamera,

  onScreenshot,

}) {

  return (

    <div className="uploadMenu">

      <button
        type="button"
        onClick={onImage}
      >

        <FiImage />

        <span>Image</span>

      </button>

      <button
        type="button"
        onClick={onFile}
      >

        <FiFile />

        <span>File</span>

      </button>

      <button
        type="button"
        onClick={onFolder}
      >

        <FiFolder />

        <span>Folder</span>

      </button>

      <button
        type="button"
        onClick={onCamera}
      >

        <FiCamera />

        <span>Camera</span>

      </button>

      <button
        type="button"
        onClick={onScreenshot}
      >

        <FiMonitor />

        <span>Screenshot</span>

      </button>

    </div>

  );

}