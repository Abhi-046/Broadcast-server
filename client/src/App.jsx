import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

export default function App() {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("message", (data) => {
      setMessages((prev) => [...prev, data]);
    });
  }, []);

  const send = () => {
    socket.emit("message", { text: msg });
    setMsg("");
  };

  return (
    <div>
      <h1>Broadcast</h1>
      <input value={msg} onChange={(e) => setMsg(e.target.value)} />
      <button onClick={send}>Send</button>

      {messages.map((m, i) => (
        <p key={i}>{m.text}</p>
      ))}
    </div>
  );
}