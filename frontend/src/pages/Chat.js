import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Chat() {

  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMsg = async () => {
    const res = await axios.post("http://localhost:5000/chat", { msg });

    setMessages([...messages, { from:"you", text: msg }, { from:"bot", text: res.data.reply }]);
    setMsg("");
  };

  return (
    <div className="container">
      <h1 className="title">Chat</h1>

      <div className="chat-box">
        {messages.map((m, i)=>(
          <p key={i} className={m.from}>{m.text}</p>
        ))}
      </div>


<input
  className="input"
  value={msg}
  placeholder="write your message"
  onChange={(e) => setMsg(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      sendMsg();
    }
  }}
/>
      <button className="btn" onClick={sendMsg}>Send</button>

      <Link to="/"><button className="back">Back</button></Link>
    </div>
  );
}

export default Chat;