import { useEffect } from "react";
import { socket } from "./main";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loadUsers } from "./chatSlice";
function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    let uname = window.localStorage.getItem("username");
    let username = uname ? uname : prompt("Enter your name");
    window.localStorage.setItem("username", username);
    socket.emit("messageVachindi", { message: "Connected", username });
  }, []);
  socket.on("messageVachindi", (msg) => {
    console.log(msg);
    dispatch(loadUsers(msg.users));
  });
  socket.on("personalMessage", function (msg) {
    console.log("personal::", msg);
  });
  return (
    <div>
      <h1>
        {window.localStorage.getItem("username")?.toUpperCase()} : Client APP
      </h1>
      <Navbar></Navbar>
      <Outlet></Outlet>
    </div>
  );
}

export default App;
