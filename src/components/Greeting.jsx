import React from 'react';
import "../styles/Greeting.css";

const Greeting = () => {
  const time = new Date().getHours();
  let message = "";

  if (time < 12) {
    message = "🌅 Good Morning";
  } else if (time < 17) {
    message = "☀️ Good Afternoon";
  } else if (time < 21) {
    message = "🌇 Good Evening";
  } else {
    message = "🌙 Good Night";
  }

  return (
    <div className="msg-box">
      <h1>{message}</h1>
    </div>
  );
};

export default Greeting;