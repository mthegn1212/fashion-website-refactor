import React, { useState, useEffect, useRef } from "react";
import { Send, MessageCircle, User, Circle, Clock } from "lucide-react";
import { useSocket } from "../hooks/useSocket";
import { chatService } from "../services/chatService";
import { useAuth } from "../store/authStore";
import ChatSidebar from "@/components/chat_component/ChatSidebar";
import { ChatContent } from "@/components/chat_component";

const Inbox = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCounts, setUnreadCounts] = useState({});

  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const {
    socket,
    isConnected,
    sendMessage,
    markAsRead,
    startTyping,
    stopTyping,
    onlineUsers,
    getOnlineUsers,
  } = useSocket(user, "admin");

  // Scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Socket event listeners
  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (message) => {
      // Add message to current conversation if it matches
      if (selectedChat && message.conversation === selectedChat._id) {
        setMessages((prev) => [...prev, message]);
        markAsRead({ conversationId: selectedChat._id });
      }

      // Update last message in conversations list
      setConversations((prev) =>
        prev.map((conv) =>
          conv._id === message.conversation
            ? { ...conv, lastMessage: message, updatedAt: new Date() }
            : conv
        )
      );
    };

    const handleMessageSent = (message) => {
      if (selectedChat && message.conversation === selectedChat._id) {
        setMessages((prev) => [...prev, message]);
      }
    };

    const handleTyping = (data) => {
      if (
        selectedChat &&
        data.conversationId === selectedChat._id &&
        data.userId !== user.id
      ) {
        setIsTyping(data.isTyping);
      }
    };

    const handleUserOnline = (data) => {
      console.log("User online status:", data);
    };

    const handleNewUserMessage = (data) => {
      console.log("New message from user:", data);
      // Refresh conversations to get updated data
      loadConversations();
    };

    socket.on("receive_message", handleReceiveMessage);
    socket.on("message_sent", handleMessageSent);
    socket.on("user_typing", handleTyping);
    socket.on("user_online", handleUserOnline);
    socket.on("new_user_message", handleNewUserMessage);

    return () => {
      socket.off("receive_message", handleReceiveMessage);
      socket.off("message_sent", handleMessageSent);
      socket.off("user_typing", handleTyping);
      socket.off("user_online", handleUserOnline);
      socket.off("new_user_message", handleNewUserMessage);
    };
  }, [socket, selectedChat, user]);

  const loadMessages = async (conversationId) => {
    try {
      const response = await chatService.getMessages(conversationId);
      if (response.success) {
        setMessages(response.data.messages);
        // Mark messages as read
        await chatService.markAsRead(conversationId, user.id);
      }
    } catch (error) {
      console.error("Error loading messages:", error);
    }
  };

  const handleSelectChat = (conversation) => {
    setSelectedChat(conversation);
    setMessages([]);
    loadMessages(conversation._id);

    // Reset unread count for this conversation
    setUnreadCounts((prev) => ({
      ...prev,
      [conversation._id]: 0,
    }));
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat || !isConnected) return;

    const otherParticipant = selectedChat.participants.find(
      (p) => p !== user.id
    );

    const messageData = {
      conversationId: selectedChat._id,
      receiverId: otherParticipant,
      content: newMessage.trim(),
      messageType: "text",
    };

    sendMessage(messageData);
    setNewMessage("");

    // Stop typing
    if (otherParticipant) {
      stopTyping({
        conversationId: selectedChat._id,
        receiverId: otherParticipant,
      });
    }
  };

  const handleInputChange = (e) => {
    setNewMessage(e.target.value);

    // Handle typing indicators
    if (selectedChat) {
      const otherParticipant = selectedChat.participants.find(
        (p) => p !== user.id
      );

      if (otherParticipant) {
        startTyping({
          conversationId: selectedChat._id,
          receiverId: otherParticipant,
        });

        // Clear previous timeout
        if (typingTimeoutRef.current) {
          clearTimeout(typingTimeoutRef.current);
        }

        // Set new timeout to stop typing
        typingTimeoutRef.current = setTimeout(() => {
          stopTyping({
            conversationId: selectedChat._id,
            receiverId: otherParticipant,
          });
        }, 1000);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatLastMessageTime = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInHours = Math.abs(now - messageTime) / 36e5;

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `${diffInMinutes} phút trước`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} giờ trước`;
    } else {
      return messageTime.toLocaleDateString("vi-VN");
    }
  };

  const getOtherParticipantId = (conversation) => {
    return conversation.participants.find((p) => p !== user.id);
  };

  // if (isLoading) {
  //   return (
  //     <div className="flex items-center justify-center h-screen">
  //       <div className="text-gray-500">Đang tải cuộc trò chuyện...</div>
  //     </div>
  //   );
  // }

  return (
    <div className="h-screen flex overflow-hidden bg-white shadow-lg rounded-xl">
      <div className=" flex h-screen ">
        <ChatSidebar />
      </div>
      <div className="w-full">
        <ChatContent />
      </div>
    </div>
  );
};

export default Inbox;
