import React from "react";
import { Bot, User } from "lucide-react";

const formatInlineText = (line) => {
  const parts = line.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s]+)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#38bdf8", textDecoration: "underline", wordBreak: "break-all" }}
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

const ChatMessage = ({ sender, text }) => {
  const isUser = sender === "user";
  const lines = String(text || "").split("\n");

  return (
    <div className={`chat-message-row ${isUser ? "user-row" : "bot-row"}`}>
      {!isUser && (
        <div className="chat-avatar bot-avatar">
          <Bot size={15} />
        </div>
      )}
      <div className={`chat-bubble ${isUser ? "user-bubble" : "bot-bubble"}`}>
        {lines.map((line, i) => (
          <React.Fragment key={i}>
            {formatInlineText(line)}
            {i < lines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </div>
      {isUser && (
        <div className="chat-avatar user-avatar">
          <User size={15} />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
