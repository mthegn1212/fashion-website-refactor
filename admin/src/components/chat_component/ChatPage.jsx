import React, { useState, useEffect, useRef } from "react";
import { useSocket } from "../../hooks/useSocket.js";
import { chatService } from "../../services/chatService.jsx";
import { Send, ArrowLeft, User, Circle } from "lucide-react";

const ChatPage = ({ userId, userInfo, conversationId, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [conversation, setConversation] = useState(null);
  const [otherParticipant, setOtherParticipant] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMoreMessages, setHasMoreMessages] = useState(true);

  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const {
    socket,
    isConnected,
    sendMessage,
    markAsRead,
    startTyping,
    stopTyping,
  } = useSocket(userId, "user");

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load conversation and messages
  useEffect(() => {
    if (conversationId && userId) {
      loadConversationData();
    }
  }, [conversationId, userId]);

  // Socket event listeners
  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (message) => {
      if (message.conversation === conversationId) {
        setMessages((prev) => [...prev, message]);
        // Mark as read
        markAsRead({ conversationId: conversationId });
      }
    };

    const handleMessageSent = (message) => {
      if (message.conversation === conversationId) {
        setMessages((prev) => [...prev, message]);
      }
    };

    const handleTyping = (data) => {
      if (data.conversationId === conversationId && data.userId !== userId) {
        setIsTyping(data.isTyping);
      }
    };

    socket.on("receive_message", handleReceiveMessage);
    socket.on("message_sent", handleMessageSent);
    socket.on("user_typing", handleTyping);

    return () => {
      socket.off("receive_message", handleReceiveMessage);
      socket.off("message_sent", handleMessageSent);
      socket.off("user_typing", handleTyping);
    };
  }, [socket, conversationId, userId]);

  const loadConversationData = async () => {
    try {
      setIsLoading(true);

      // Load conversation details
      const convResponse = await chatService.getConversation(conversationId);
      if (convResponse.success) {
        setConversation(convResponse.data);

        // Find other participant
        const other = convResponse.data.participants.find(
          (p) => p._id !== userId
        );
        setOtherParticipant(other);
      }

      // Load messages
      const messagesResponse = await chatService.getMessages(
        conversationId,
        1,
        50
      );
      if (messagesResponse.success) {
        setMessages(messagesResponse.data.messages);
        setHasMoreMessages(messagesResponse.data.pagination.hasNext);
      }

      // Mark all messages as read
      await chatService.markAsRead(conversationId, userId);
    } catch (error) {
      console.error("Error loading conversation data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreMessages = async () => {
    if (!hasMoreMessages || isLoading) return;

    try {
      setIsLoading(true);
      const response = await chatService.getMessages(
        conversationId,
        page + 1,
        50
      );

      if (response.success) {
        const newMessages = response.data.messages;
        setMessages((prev) => [...newMessages, ...prev]);
        setPage((prev) => prev + 1);
        setHasMoreMessages(response.data.pagination.hasNext);
      }
    } catch (error) {
      console.error("Error loading more messages:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !otherParticipant || !isConnected) return;

    const messageData = {
      conversationId: conversationId,
      receiverId: otherParticipant._id,
      content: newMessage.trim(),
      messageType: "text",
    };

    sendMessage(messageData);
    setNewMessage("");

    // Stop typing
    if (otherParticipant) {
      stopTyping({
        conversationId: conversationId,
        receiverId: otherParticipant._id,
      });
    }
  };

  const handleInputChange = (e) => {
    setNewMessage(e.target.value);

    // Handle typing indicators
    if (otherParticipant && conversationId) {
      startTyping({
        conversationId: conversationId,
        receiverId: otherParticipant._id,
      });

      // Clear previous timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Set new timeout to stop typing
      typingTimeoutRef.current = setTimeout(() => {
        stopTyping({
          conversationId: conversationId,
          receiverId: otherParticipant._id,
        });
      }, 1000);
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

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString("vi-VN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Group messages by date
  const groupMessagesByDate = (messages) => {
    const groups = {};
    messages.forEach((message) => {
      const date = new Date(message.createdAt).toDateString();
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
    });
    return groups;
  };

  const messageGroups = groupMessagesByDate(messages);

  if (isLoading && messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Đang tải cuộc trò chuyện...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center space-x-3">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
          {otherParticipant?.avatar ? (
            <img
              src={otherParticipant.avatar}
              alt={otherParticipant.username}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User size={20} className="text-gray-600" />
          )}
        </div>

        <div className="flex-1">
          <h1 className="font-medium text-gray-900">
            {otherParticipant?.username || "Unknown User"}
          </h1>
          <div className="flex items-center space-x-2">
            <Circle
              size={8}
              className={`${
                isConnected ? "text-green-500" : "text-gray-400"
              } fill-current`}
            />
            <span className="text-sm text-gray-500">
              {isConnected ? "Đang hoạt động" : "Ngoại tuyến"}
            </span>
          </div>
        </div>

        {otherParticipant?.role === "admin" && (
          <span className="px-3 py-1 text-sm bg-green-100 text-green-600 rounded-full">
            Admin
          </span>
        )}
      </div>

      {/* Messages */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
        onScroll={(e) => {
          if (e.target.scrollTop === 0 && hasMoreMessages) {
            loadMoreMessages();
          }
        }}
      >
        {hasMoreMessages && (
          <div className="text-center">
            <button
              onClick={loadMoreMessages}
              disabled={isLoading}
              className="text-blue-500 hover:text-blue-600 text-sm"
            >
              {isLoading ? "Đang tải..." : "Tải tin nhắn cũ hơn"}
            </button>
          </div>
        )}

        {Object.entries(messageGroups).map(([date, dayMessages]) => (
          <div key={date}>
            {/* Date separator */}
            <div className="text-center my-4">
              <span className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">
                {formatDate(dayMessages[0].createdAt)}
              </span>
            </div>

            {/* Messages for this date */}
            {dayMessages.map((message) => (
              <div
                key={message._id}
                className={`flex ${
                  message.sender._id === userId
                    ? "justify-end"
                    : "justify-start"
                } mb-3`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.sender._id === userId
                      ? "bg-green-500 text-white"
                      : "bg-white text-gray-800 border"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender._id === userId
                        ? "text-green-100"
                        : "text-gray-500"
                    }`}
                  >
                    {formatTime(message.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 px-4 py-2 rounded-lg border">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t p-4">
        <div className="flex space-x-3">
          <input
            type="text"
            value={newMessage}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Nhập tin nhắn..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            disabled={!isConnected || !otherParticipant}
          />
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim() || !isConnected || !otherParticipant}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            <Send size={16} />
            <span>Gửi</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
