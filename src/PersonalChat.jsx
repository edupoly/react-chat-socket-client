import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { socket } from "./main";
function PersonalChat() {
  var { socid, uname } = useParams();
  var [newmessage, setnewmessage] = useState("");
  function sendPersonalMessage() {
    socket.emit("personalChat", { socid, uname, ms: newmessage });
  }
  return (
    <div>
      <h2>PersonalChat:{uname}</h2>
      <div
        className="w-50 border border-2 border-success"
        style={{ height: "200px" }}
      ></div>
      <textarea
        onChange={(e) => {
          setnewmessage(e.target.value);
        }}
      ></textarea>
      <button
        onClick={() => {
          sendPersonalMessage();
        }}
      >
        Send
      </button>
    </div>
  );
}

export default PersonalChat;
