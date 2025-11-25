import React, { useState, useEffect } from "react";
import Chat from "./chat.jsx";
import { chatService } from "../../services/chatService.js";
import { FaRegMessage } from "react-icons/fa6";

const ChatProvider = ({ user, setShowChat }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Load unread count when component mounts
  useEffect(() => {
    if (user && user.id) {
      loadUnreadCount();
    }
  }, [user]);

  const loadUnreadCount = async () => {
    try {
      const response = await chatService.getUnreadCount(user.id);
      if (response.success) {
        setUnreadCount(response.data.unreadCount);
      }
    } catch (error) {
      console.error("Error loading unread count:", error);
    }
  };

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);

    // Reset unread count when opening chat
    if (!isChatOpen) {
      setUnreadCount(0);
    }
  };

  // Don't render if no user
  if (!user) {
    return null;
  }

  return (
    <>
      {isChatOpen && <Chat user={user} onToggle={toggleChat} />}

      <div
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="relative p-2 text-white transition-colors duration-200 rounded-full cursor-pointer hover:bg-white/20"
      >
        <FaRegMessage className="text-xl transition-transform duration-200 md:text-2xl hover:scale-110" />

        {!isChatOpen && unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 text-center bg-indigo-600 leading-5  text-white text-xs font-semibold rounded-full flex items-center justify-center min-w-[20px]">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </div>
    </>
  );
};

export default ChatProvider;
