import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:8006";

export const useSocket = (user, userType = "user") => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!user) return;

    // Tạo socket connection
    const socketInstance = io(SOCKET_URL, {
      transports: ["websocket", "polling"],
      autoConnect: true,
    });

    socketRef.current = socketInstance;

    // Connection events
    socketInstance.on("connect", () => {
      console.log("Connected to socket server");
      setIsConnected(true);

      // Join room sau khi connect
      socketInstance.emit("join", {
        userId: user.id,
        userType: userType,
      });
    });

    socketInstance.on("disconnect", () => {
      console.log("Disconnected from socket server");
      setIsConnected(false);
    });

    socketInstance.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
      setIsConnected(false);
    });

    // Chat events
    socketInstance.on("online_users", (users) => {
      setOnlineUsers(users);
    });

    socketInstance.on("user_online", (data) => {
      console.log("User status changed:", data);
    });

    socketInstance.on("error", (error) => {
      console.error("Socket error:", error);
    });

    setSocket(socketInstance);

    // Cleanup
    return () => {
      console.log("Cleaning up socket connection");
      socketInstance.disconnect();
      setSocket(null);
      setIsConnected(false);
    };
  }, [user.id, userType]);

  // Send message function
  const sendMessage = (data) => {
    if (socket && isConnected) {
      socket.emit("send_message", data);
    } else {
      console.warn("Socket not connected, cannot send message");
    }
  };

  // Mark as read function
  const markAsRead = (data) => {
    if (socket && isConnected) {
      socket.emit("mark_as_read", data);
    }
  };

  // Typing indicators
  const startTyping = (data) => {
    if (socket && isConnected) {
      socket.emit("typing_start", data);
    }
  };

  const stopTyping = (data) => {
    if (socket && isConnected) {
      socket.emit("typing_stop", data);
    }
  };

  return {
    socket,
    isConnected,
    onlineUsers,
    sendMessage,
    markAsRead,
    startTyping,
    stopTyping,
  };
};
