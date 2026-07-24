import React, { useState } from "react";
import { socket } from "./main";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Groupchat() {
  let [messages, setMessages] = useState([]);
  let [newmsg, setNewMsg] = useState("");
  var { users } = useSelector((state) => state.chatR);
  console.log("users::::::", users);
  socket.on("messageVachindi", (msg) => {
    console.log(msg);
    setMessages([...messages, msg]);
  });
  function sendMessage() {
    socket.emit("messageVachindi", {
      message: newmsg,
      username: window.localStorage.getItem("username"),
    });
  }
  return (
    <div className="d-flex">
      <div className="w-75 border border-2" style={{ height: "500px" }}>
        <ul>
          {messages.map(({ message, username }) => {
            return (
              <li>
                {username}:{message}
              </li>
            );
          })}
        </ul>
        <textarea
          onChange={(e) => {
            setNewMsg(e.target.value);
          }}
        ></textarea>
        <button
          onClick={() => {
            sendMessage();
          }}
        >
          Send
        </button>
      </div>
      <div className="w-25 border border-2 border-danger">
        <ul>
          {Object.entries(users).map((user) => {
            return (
              <li>
                <Link to={`/personalChat/${user[0]}/${user[1]}`}>
                  {user[1]}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default Groupchat;
