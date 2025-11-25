# Chat Components Documentation

## Tổng quan

Bộ component chat real-time cho phép user chat với admin sử dụng Socket.IO và REST API.

## Components

### 1. ChatProvider

Component wrapper chính để tích hợp chat vào ứng dụng.

**Props:**

- `userId` (string): ID của user hiện tại
- `userInfo` (object): Thông tin user

**Features:**

- Floating chat button
- Hiển thị số tin nhắn chưa đọc
- Quản lý state mở/đóng chat

### 2. Chat

Component chat popup chính.

**Props:**

- `userId` (string): ID của user
- `userInfo` (object): Thông tin user
- `isOpen` (boolean): Trạng thái mở/đóng
- `onToggle` (function): Callback khi toggle chat

**Features:**

- Chat popup với admin
- Real-time messaging
- Typing indicators
- Connection status
- Minimize/maximize

### 3. ChatList

Component hiển thị danh sách conversations.

**Props:**

- `userId` (string): ID của user
- `onSelectConversation` (function): Callback khi chọn conversation

**Features:**

- Danh sách conversations
- Thời gian tin nhắn cuối
- Avatar participants
- Status admin

### 4. ChatPage

Component chat full-screen.

**Props:**

- `userId` (string): ID của user
- `userInfo` (object): Thông tin user
- `conversationId` (string): ID conversation
- `onBack` (function): Callback quay lại

**Features:**

- Chat full-screen
- Load more messages
- Group messages by date
- Real-time updates

## Hooks

### useSocket

Hook quản lý Socket.IO connection.

**Parameters:**

- `userId` (string): ID của user
- `userType` (string): 'user' hoặc 'admin'

**Returns:**

- `socket`: Socket instance
- `isConnected` (boolean): Trạng thái kết nối
- `sendMessage` (function): Gửi tin nhắn
- `markAsRead` (function): Đánh dấu đã đọc
- `startTyping` (function): Bắt đầu typing
- `stopTyping` (function): Dừng typing

## Services

### chatService

Service gọi API chat.

**Methods:**

- `getConversations(userId)`: Lấy danh sách conversations
- `createConversation(userId, participantId)`: Tạo conversation mới
- `getMessages(conversationId, page, limit)`: Lấy messages
- `markAsRead(conversationId, userId)`: Đánh dấu đã đọc
- `getUnreadCount(userId)`: Lấy số tin nhắn chưa đọc

## Setup

### 1. Cài đặt dependencies

```bash
npm install socket.io-client
```

### 2. Import components

```jsx
import { ChatProvider } from "./components/chat_component";
```

### 3. Sử dụng trong App

```jsx
function App() {
  const { user } = useAuth();

  return (
    <div>
      {/* App content */}

      {user && <ChatProvider userId={user.id} userInfo={user} />}
    </div>
  );
}
```

### 4. Cấu hình API

Cập nhật URL trong `chatService.js`:

```js
const CHAT_API_BASE = "http://localhost:8008/api/chat";
```

### 5. Cấu hình Socket

Cập nhật URL trong `useSocket.js`:

```js
const SOCKET_URL = "http://localhost:8008";
```

## Styling

Components sử dụng Tailwind CSS. Đảm bảo Tailwind được setup trong project.

## Real-time Events

### Client gửi:

- `join`: Tham gia chat room
- `send_message`: Gửi tin nhắn
- `mark_as_read`: Đánh dấu đã đọc
- `typing_start/stop`: Typing indicators

### Client nhận:

- `receive_message`: Nhận tin nhắn mới
- `message_sent`: Xác nhận tin nhắn đã gửi
- `user_typing`: User đang typing
- `message_read`: Tin nhắn đã được đọc

## Error Handling

- Hiển thị trạng thái loading
- Xử lý lỗi kết nối Socket
- Fallback khi API fails
- Retry mechanisms

## Performance

- Lazy loading messages
- Pagination cho chat history
- Debounce typing indicators
- Cleanup socket connections

## Security

- Validate user permissions
- Sanitize message content
- Rate limiting
- Authentication required
