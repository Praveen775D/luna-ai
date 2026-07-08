// src/components/Header.jsx
import {
  FiCpu,
  FiCircle
} from "react-icons/fi";

import "../styles/header.css";


export default function Header() {

  return (

    <header className="header">


      <div className="headerLeft">

        <div className="title">

          🌙

          <h2>
            Luna AI
          </h2>

        </div>


        <span>
          Local Desktop Assistant
        </span>


      </div>




      <div className="headerRight">


        <div className="status">

          <FiCircle />

          Connected

        </div>



        <div className="model">

          <FiCpu />

          Ollama

        </div>


      </div>


    </header>

  );

}