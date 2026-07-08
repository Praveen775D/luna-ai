import {
  FiPlus,
  FiSearch,
  FiMessageSquare,
  FiSettings,
  FiTrash2,
  FiClock,
} from "react-icons/fi";

import { motion } from "framer-motion";

import "../styles/sidebar.css";


const todayChats = [
  "Python Interview",
  "Resume Review",
  "Luna Features",
];


const yesterdayChats = [
  "React Project",
  "Weather API",
];


export default function Sidebar() {

  return (

    <motion.aside
      className="sidebar"
      initial={{ x:-80, opacity:0 }}
      animate={{ x:0, opacity:1 }}
      transition={{duration:0.4}}
    >


      {/* Logo */}

      <div className="logoArea">

        <div className="logoCircle">
          🌙
        </div>


        <div>
          <h2>
            Luna AI
          </h2>

          <span>
            Local Assistant
          </span>
        </div>

      </div>



      {/* New Chat */}

      <button className="newChat">

        <FiPlus />

        New Chat

      </button>




      {/* Search Chats */}

      <div className="searchBox">

        <FiSearch />

        <input
          placeholder="Search chats"
        />

      </div>




      {/* Today */}

      <div className="historyTitle">

        <FiClock />

        Today

      </div>



      {
        todayChats.map((chat,index)=>(

          <div
            className="historyItem"
            key={index}
          >

            <FiMessageSquare />


            <span>
              {chat}
            </span>


            <FiTrash2
              className="delete"
            />

          </div>

        ))
      }





      {/* Yesterday */}


      <div className="historyTitle">

        <FiClock />

        Yesterday

      </div>



      {
        yesterdayChats.map((chat,index)=>(

          <div
            className="historyItem"
            key={index}
          >

            <FiMessageSquare />


            <span>
              {chat}
            </span>


            <FiTrash2
              className="delete"
            />


          </div>

        ))
      }





      {/* Bottom */}

      <div className="bottomMenu">


        <button>

          <FiSettings />

          Settings

        </button>


      </div>


    </motion.aside>

  );

}