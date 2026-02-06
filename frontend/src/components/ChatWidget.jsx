import { useState } from "react";
import ChatWindow from "./ChatWindow";

function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && <ChatWindow onClose={() => setOpen(false)} />}
      <button className="chat-button" onClick={() => setOpen(!open)}>
        💬
      </button>
    </>
  );
}

export default ChatWidget;
