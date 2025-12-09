import React from "react";
import { Link } from "react-router-dom";
import Frame from "./Frame";
import "./Home.css";

import { FaUserMd, FaHeartbeat, FaComments, FaSyringe } from "react-icons/fa";

function Home() {
  return (
    <div className="home-container">
      <h1 className="title">Diabetes Helper</h1>

      {/* أيقونات ديكورية فوق */}
      <div className="medical-icons">
        <FaUserMd className="icon" />
        <FaHeartbeat className="icon" />
        <FaSyringe className="icon" />
      </div>

      <Frame>
        <div className="button-group">
          <Link to="/tips">
            <button className="btn">
              <FaHeartbeat className="btn-icon" /> Tips
            </button>
          </Link>

          <Link to="/test">
            <button className="btn">
              <FaSyringe className="btn-icon" /> Test
            </button>
          </Link>

          <Link to="/chat">
            <button className="btn">
              <FaComments className="btn-icon" /> Chat
            </button>
          </Link>
        </div>
      </Frame>
    </div>
  );
}

export default Home;