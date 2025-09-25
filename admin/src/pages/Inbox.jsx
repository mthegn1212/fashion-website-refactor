import React, { useState } from "react";
import { Send } from "lucide-react";

const Inbox = () => {
  // Fake dữ liệu tạm
  const conversations = [
    { id: 1, name: "Nguyễn Văn A", lastMsg: "Em muốn hỏi về đơn hàng 123..." },
    { id: 2, name: "Trần Thị B", lastMsg: "Shop có size M không ạ?" },
    { id: 3, name: "Lê Văn C", lastMsg: "Tôi muốn đổi trả sản phẩm" },
  ];

  const [selectedChat, setSelectedChat] = useState(conversations[0]);
  const [messages, setMessages] = useState([
    { from: "user", text: "Em muốn hỏi về đơn hàng 123..." },
    { from: "admin", text: "Chào bạn, mình sẽ kiểm tra giúp ngay nhé." },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { from: "admin", text: newMessage }]);
    setNewMessage("");
  };

  return (
    <>
      <div className="border border-gray-400 rounded-2xl shadow-lg bg-white ">
        <div className="flex p-2 h-screen rounded-2xl">
          {/* Sidebar */}
          <div className="w-1/4 border-r p-4">
            <h2 className="text-xl font-semibold mb-4">Hội thoại</h2>
            <ul className="space-y-2">
              {conversations.map((c) => (
                <li
                  key={c.id}
                  onClick={() => setSelectedChat(c)}
                  className={`p-3 rounded-md cursor-pointer ${
                    selectedChat.id === c.id
                      ? "bg-pink-100 border border-pink-300"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-gray-500 truncate">{c.lastMsg}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Chat box */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b bg-white">
              <h3 className="font-semibold text-lg">{selectedChat.name}</h3>
              <p className="text-sm text-gray-500">Đang hoạt động</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.from === "admin" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`px-3 py-2 rounded-lg max-w-xs ${
                      msg.from === "admin"
                        ? "bg-pink-300 text-black rounded-br-none"
                        : "bg-gray-200 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t bg-white flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Nhập tin nhắn..."
                className="flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-pink-300"
              />
              <button
                onClick={sendMessage}
                className="bg-pink-400 hover:bg-pink-500 text-white px-4 py-2 rounded-lg flex items-center gap-1"
              >
                <Send size={18} />
                Gửi
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Inbox;
