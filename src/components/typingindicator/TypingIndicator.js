import React from "react";
import "./typingindi.css";

const TypingIndicator = ({ isTyping }) => {
  return (
    <div className="ps-4 typing-indicator-container">
      <span className="typing-indicator"></span>
      <span className="typing-indicator"></span>
      <span className="typing-indicator"></span>
    </div>
  );
};

export default TypingIndicator;
