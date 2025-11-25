import React, { useState, useEffect, useRef } from "react";
import { Send, MessageCircle, User, Circle, Clock } from "lucide-react";
import { useSocket } from "../hooks/useSocket";
import { chatService } from "../services/chatService";
import { useAuth } from "../store/authStore";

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
    // scrollToBottom();
  }, [messages]);

  // Load conversations when component mounts
  useEffect(() => {
    if (user?.id) {
      loadConversations();
    }
  }, [user]);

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

  const loadConversations = async () => {
    try {
      setIsLoading(true);
      const response = await chatService.getConversations(user.id);
      if (response.success) {
        setConversations(response.data);

        // Load unread counts for each conversation
        const unreadCountsData = {};
        for (const conv of response.data) {
          try {
            const unreadRes = await chatService.getUnreadCount(conv._id);
            if (unreadRes.success) {
              unreadCountsData[conv._id] = unreadRes.data.unreadCount || 0;
            }
          } catch (error) {
            unreadCountsData[conv._id] = 0;
          }
        }
        setUnreadCounts(unreadCountsData);

        if (!selectedChat && response.data.length > 0) {
          setSelectedChat(response.data[0]);
        }
      }
    } catch (error) {
      console.error("Error loading conversations:", error);
    } finally {
      setIsLoading(false);
    }
  };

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Đang tải cuộc trò chuyện...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container px-4 py-1 mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Hộp thư hỗ trợ khách hàng
          </h1>
        </div>

        <div className="overflow-hidden bg-white shadow-lg rounded-xl">
          <div className="flex h-[calc(100vh-180px)]">
            {/* Sidebar */}
            <div className="w-1/3 border-r border-gray-200 bg-gray-50">
              <div className="p-4 bg-white border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Cuộc trò chuyện
                  </h2>
                  <div className="flex items-center space-x-2">
                    <Circle
                      size={8}
                      className={`${
                        isConnected ? "text-green-500" : "text-red-500"
                      } fill-current`}
                    />
                    <span className="text-xs text-gray-500">
                      {isConnected ? "Đã kết nối" : "Đang kết nối..."}
                    </span>
                  </div>
                </div>
              </div>

              {conversations.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 p-8 text-gray-500">
                  <MessageCircle size={48} className="mb-4 text-gray-400" />
                  <p className="text-center">Chưa có cuộc trò chuyện nào</p>
                  <p className="mt-2 text-sm text-center text-gray-400">
                    Cuộc trò chuyện sẽ xuất hiện khi khách hàng gửi tin nhắn
                  </p>
                </div>
              ) : (
                <div className="overflow-y-auto">
                  {conversations.map((conv) => {
                    const otherParticipantId = getOtherParticipantId(conv);
                    const isOnline = onlineUsers.some(
                      (u) => u.userId === otherParticipantId
                    );
                    const unreadCount = unreadCounts[conv._id] || 0;

                    return (
                      <div
                        key={conv._id}
                        onClick={() => handleSelectChat(conv)}
                        className={`p-4 cursor-pointer transition-all duration-200 border-b border-gray-100 hover:bg-blue-50 ${
                          selectedChat?._id === conv._id
                            ? "bg-blue-100 border-l-4 border-l-blue-500"
                            : ""
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="relative">
                            <div className="flex items-center justify-center w-12 h-12 bg-blue-500 rounded-full shadow-md">
                              <User size={20} className="text-white" />
                            </div>
                            {isOnline && (
                              <div className="absolute w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-sm -bottom-1 -right-1"></div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <p className="font-semibold text-gray-800 truncate">
                                  Khách hàng #{otherParticipantId?.slice(-6)}
                                </p>
                                {isOnline && (
                                  <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                                    Online
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center space-x-2">
                                {unreadCount > 0 && (
                                  <span className="flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 rounded-full">
                                    {unreadCount > 99 ? "99+" : unreadCount}
                                  </span>
                                )}
                                {conv.lastMessage && (
                                  <div className="flex items-center text-xs text-gray-500">
                                    <Clock size={12} className="mr-1" />
                                    {formatLastMessageTime(conv.updatedAt)}
                                  </div>
                                )}
                              </div>
                            </div>

                            {conv.lastMessage ? (
                              <p className="mt-2 text-sm text-gray-600 truncate">
                                {conv.lastMessage.content}
                              </p>
                            ) : (
                              <p className="mt-2 text-sm text-gray-400">
                                Chưa có tin nhắn nào
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Chat box */}
            <div className="flex flex-col flex-1">
              {selectedChat ? (
                <>
                  {/* Header */}
                  <div className="p-4 bg-white border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-12 h-12 bg-blue-500 rounded-full shadow-lg">
                        <User size={20} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          Khách hàng #
                          {getOtherParticipantId(selectedChat)?.slice(-6)}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <Circle
                            size={8}
                            className={`${
                              onlineUsers.some(
                                (u) =>
                                  u.userId ===
                                  getOtherParticipantId(selectedChat)
                              )
                                ? "text-green-500"
                                : "text-gray-400"
                            } fill-current`}
                          />
                          <p className="text-sm text-gray-600">
                            {onlineUsers.some(
                              (u) =>
                                u.userId === getOtherParticipantId(selectedChat)
                            )
                              ? "Đang hoạt động"
                              : "Ngoại tuyến"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-gray-50">
                    {messages.length === 0 ? (
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center text-gray-500">
                          <MessageCircle
                            size={48}
                            className="mx-auto mb-4 text-gray-400"
                          />
                          <p>Chưa có tin nhắn nào</p>
                          <p className="mt-2 text-sm text-gray-400">
                            Tin nhắn sẽ xuất hiện ở đây
                          </p>
                        </div>
                      </div>
                    ) : (
                      messages.map((msg) => (
                        <div
                          key={msg._id}
                          className={`flex ${
                            msg.sender === user.id
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <div
                            className={`px-4 py-3 rounded-2xl max-w-xs lg:max-w-md shadow-sm ${
                              msg.sender === user.id
                                ? "bg-blue-500 text-white rounded-br-md"
                                : "bg-white text-gray-800 rounded-bl-md border border-gray-200"
                            }`}
                          >
                            <p className="text-sm leading-relaxed">
                              {msg.content}
                            </p>
                            <p
                              className={`mt-2 text-xs ${
                                msg.sender === user.id
                                  ? "text-blue-100"
                                  : "text-gray-500"
                              }`}
                            >
                              {formatTime(msg.createdAt)}
                            </p>
                          </div>
                        </div>
                      ))
                    )}

                    {/* Typing indicator */}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="px-4 py-3 bg-white border border-gray-200 shadow-sm rounded-2xl rounded-bl-md">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input */}
                  <div className="p-4 bg-white border-t border-gray-200">
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        placeholder="Nhập tin nhắn của bạn..."
                        className="flex-1 px-4 py-3 transition-all border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={!isConnected}
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim() || !isConnected}
                        className="flex items-center gap-2 px-6 py-3 text-white transition-all bg-blue-500 rounded-lg shadow-sm hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
                      >
                        <Send size={18} />
                        <span className="hidden sm:inline">Gửi</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-full bg-gray-50">
                  <div className="text-center text-gray-500">
                    <MessageCircle
                      size={64}
                      className="mx-auto mb-6 text-gray-400"
                    />
                    <h3 className="mb-2 text-lg font-medium text-gray-700">
                      Chọn cuộc trò chuyện
                    </h3>
                    <p className="text-gray-500">
                      Chọn một cuộc trò chuyện từ danh sách bên trái để bắt đầu
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inbox;
