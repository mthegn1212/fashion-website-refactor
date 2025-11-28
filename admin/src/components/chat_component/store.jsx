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
              Khách hàng #{getOtherParticipantId(selectedChat)?.slice(-6)}
            </h3>
            <div className="flex items-center space-x-2">
              <Circle
                size={8}
                className={`${
                  onlineUsers.some(
                    (u) => u.userId === getOtherParticipantId(selectedChat)
                  )
                    ? "text-green-500"
                    : "text-gray-400"
                } fill-current`}
              />
              <p className="text-sm text-gray-600">
                {onlineUsers.some(
                  (u) => u.userId === getOtherParticipantId(selectedChat)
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
              <MessageCircle size={48} className="mx-auto mb-4 text-gray-400" />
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
                msg.sender === user.id ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-3 rounded-2xl max-w-xs lg:max-w-md shadow-sm ${
                  msg.sender === user.id
                    ? "bg-blue-500 text-white rounded-br-md"
                    : "bg-white text-gray-800 rounded-bl-md border border-gray-200"
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
                <p
                  className={`mt-2 text-xs ${
                    msg.sender === user.id ? "text-blue-100" : "text-gray-500"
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
        <MessageCircle size={64} className="mx-auto mb-6 text-gray-400" />
        <h3 className="mb-2 text-lg font-medium text-gray-700">
          Chọn cuộc trò chuyện
        </h3>
        <p className="text-gray-500">
          Chọn một cuộc trò chuyện từ danh sách bên trái để bắt đầu
        </p>
      </div>
    </div>
  )}
</div>;
