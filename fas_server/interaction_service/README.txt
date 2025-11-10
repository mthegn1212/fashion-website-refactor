# Chat Real-time API Documentation

## API Endpoints

### Base URL: `http://localhost:8008/api/chat`

### 1. Lấy danh sách conversations

```
GET /conversations?userId={userId}
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "conversation_id",
      "participants": [
        {
          "_id": "user_id",
          "username": "user1",
          "email": "user@example.com",
          "role": "user"
        }
      ],
      "lastMessage": {
        "_id": "message_id",
        "content": "Hello!",
        "sender": { "username": "user1" },
        "createdAt": "2023-..."
      },
      "updatedAt": "2023-..."
    }
  ]
}
```

### 2. Tạo conversation mới

```
POST /conversations
```

**Body:**

```json
{
  "userId": "current_user_id",
  "participantId": "other_user_id"
}
```

### 3. Lấy messages trong conversation

```
GET /conversations/{conversationId}/messages?page=1&limit=50
```

**Response:**

```json
{
  "success": true,
  "data": {
    "messages": [
      {
        "_id": "message_id",
        "conversation": "conversation_id",
        "sender": {
          "_id": "user_id",
          "username": "user1"
        },
        "receiver": {
          "_id": "receiver_id",
          "username": "user2"
        },
        "content": "Hello!",
        "messageType": "text",
        "isRead": false,
        "createdAt": "2023-..."
      }
    ],
    "pagination": {
      "current": 1,
      "total": 5,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

### 4. Đánh dấu tin nhắn đã đọc

```
PUT /conversations/{conversationId}/read
```

**Body:**

```json
{
  "userId": "current_user_id"
}
```

### 5. Lấy số tin nhắn chưa đọc

```
GET /unread-count?userId={userId}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "unreadCount": 5
  }
}
```

### 6. Admin: Lấy danh sách users có conversation

```
GET /admin/users-with-conversations?adminId={adminId}
```

## Socket.IO Events

### Client → Server Events

#### 1. join

Tham gia chat room

```javascript
socket.emit("join", {
  userId: "user123",
  userType: "user", // hoặc 'admin'
});
```

#### 2. send_message

Gửi tin nhắn

```javascript
socket.emit("send_message", {
  conversationId: "conv123", // optional
  receiverId: "receiver456",
  content: "Hello!",
  messageType: "text", // 'text', 'image', 'file'
});
```

#### 3. mark_as_read

Đánh dấu đã đọc

```javascript
socket.emit("mark_as_read", {
  conversationId: "conv123",
  messageId: "msg456", // optional
});
```

#### 4. typing_start / typing_stop

Indicator typing

```javascript
socket.emit("typing_start", {
  conversationId: "conv123",
  receiverId: "receiver456",
});

socket.emit("typing_stop", {
  conversationId: "conv123",
  receiverId: "receiver456",
});
```

#### 5. get_online_users

Lấy danh sách user online (chỉ admin)

```javascript
socket.emit("get_online_users");
```

### Server → Client Events

#### 1. receive_message

Nhận tin nhắn mới

```javascript
socket.on("receive_message", (message) => {
  console.log("New message:", message);
});
```

#### 2. message_sent

Xác nhận tin nhắn đã gửi

```javascript
socket.on("message_sent", (message) => {
  console.log("Message sent:", message);
});
```

#### 3. message_read

Tin nhắn đã được đọc

```javascript
socket.on("message_read", (data) => {
  console.log("Message read:", data);
});
```

#### 4. user_typing

User đang typing

```javascript
socket.on("user_typing", (data) => {
  console.log("User typing:", data.isTyping);
});
```

#### 5. online_users

Danh sách user online (cho admin)

```javascript
socket.on("online_users", (users) => {
  console.log("Online users:", users);
});
```

#### 6. user_online

Status user online/offline

```javascript
socket.on("user_online", (data) => {
  console.log("User status:", data.status);
});
```

#### 7. new_user_message

Tin nhắn mới từ user (cho admin)

```javascript
socket.on("new_user_message", (message) => {
  console.log("New message from user:", message);
});
```

## Setup Client

### React Example

```javascript
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const ChatComponent = ({ userId, userType }) => {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    const socketInstance = io("http://localhost:8008");

    socketInstance.emit("join", {
      userId: userId,
      userType: userType,
    });

    socketInstance.on("receive_message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socketInstance.on("message_sent", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    setSocket(socketInstance);

    return () => socketInstance.disconnect();
  }, [userId, userType]);

  const sendMessage = (receiverId) => {
    if (socket && newMessage.trim()) {
      socket.emit("send_message", {
        receiverId: receiverId,
        content: newMessage,
        messageType: "text",
      });
      setNewMessage("");
    }
  };

  return (
    <div>
      <div>
        {messages.map((msg) => (
          <div key={msg._id}>
            <strong>{msg.sender.username}:</strong> {msg.content}
          </div>
        ))}
      </div>
      <input
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        placeholder="Type a message..."
      />
      <button onClick={() => sendMessage("admin_id")}>Send</button>
    </div>
  );
};
```

## Deployment Notes

1. Đảm bảo port 8008 được expose trong docker-compose
2. Configure CORS cho các client domains
3. Setup MongoDB connection string trong .env
4. Socket.IO cần HTTP server, không chỉ Express app

## Testing

Có thể test Socket.IO bằng:

- Postman (có hỗ trợ WebSocket)
- Browser console
- Socket.IO client library