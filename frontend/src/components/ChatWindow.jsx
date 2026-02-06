import { useState } from "react";
import axios from "axios";
import MessageBubble from "./MessageBubble";
import QuickReplies from "./QuickReplies";

function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi 👋 How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    const userText = text || input;
    if (!userText) return;

    setMessages(prev => [...prev, { sender: "user", text: userText }]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:5000/api/chat", {
        message: userText
      });

      setMessages(prev => [
        ...prev,
        { sender: "bot", text: response.data.reply }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "Something went wrong. Please try again." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-title">
          🤖 AmplifyEase Bot
        </div>
        <button onClick={onClose}>✖</button>
      </div>

      <div className="chat-body">
        {messages.map((msg, i) => (
          <MessageBubble key={i} sender={msg.sender} text={msg.text} />
        ))}

        {loading && (
          <div className="typing-indicator">
            Bot is typing<span>.</span><span>.</span><span>.</span>
          </div>
        )}
      </div>

      <QuickReplies onSelect={sendMessage} />

      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={() => sendMessage()}>Send</button>
      </div>
    </div>
  );
}

export default ChatWindow;
