"use client";

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");

  const messages = [
    `Hi, my name is ${name || "Guest"} and I learnt Generative A.I from Moringa! 🚀`,
    `Hello there! ${name || "Stranger"} here, exploring the magic of Generative A.I! ✨`,
    `${name || "Hey"} says: I just dived into Generative A.I at Moringa! 💡`,
  ];

  function generateMessage() {
    return messages[Math.floor(Math.random() * messages.length)];
  }

  const emojiSize = Math.min(3, 1 + name.length / 5);
  const bounceDistance = Math.min(50, name.length * 5);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f6d365, #fda085)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          textAlign: "center",
          maxWidth: "500px",
          width: "100%",
          position: "relative",
        }}
      >
        <h1
          style={{
            color: "#ff6b6b",
            fontSize: "1.8rem",
            transition: "color 0.5s ease",
          }}
          onMouseOver={(e) => (e.target.style.color = "#1dd1a1")}
          onMouseOut={(e) => (e.target.style.color = "#ff6b6b")}
        >
          {generateMessage()}
        </h1>

        <div
          style={{
            fontSize: `${emojiSize}rem`,
            display: "inline-block",
            transition: "transform 0.3s ease",
            transform: `translateX(${Math.sin(Date.now() / 200) * bounceDistance}px)`,
            margin: "20px 0",
          }}
        >
          🚀
        </div>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "14px 20px",
            marginTop: "15px",
            borderRadius: "12px",
            border: "2px solid #ff6b6b",
            outline: "none",
            fontSize: "1rem",
            width: "100%",
            backgroundColor: "#ffeaea", 
            color: "#333",
            fontWeight: "500",
            transition: "all 0.3s ease",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#1dd1a1";
            e.target.style.boxShadow = "0 0 12px rgba(29, 209, 161, 0.6)";
            e.target.style.backgroundColor = "#eafff5"; 
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#ff6b6b";
            e.target.style.boxShadow = "none";
            e.target.style.backgroundColor = "#ffeaea";
          }}
        />
      </div>
    </div>
  );
}