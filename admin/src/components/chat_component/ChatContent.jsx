import { useChat } from "@/store/chatStore";
import { MessageCircle, User } from "lucide-react";

const ChatContent = () => {
  const { selectedChat, selectedUser } = useChat();
  return (
    <>
      <div className="flex flex-col flex-1">
        {selectedChat ? (
          <>
            {/* Header */}
            <div className="p-2 px-5 bg-white border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-500 rounded-full shadow-lg">
                  <User size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {selectedUser.name}
                  </h3>
                  {/* <div className="flex items-center space-x-2">
                    <p className="text-sm text-gray-600">
                      {onlineUsers.some(
                        (u) => u.userId === getOtherParticipantId(selectedChat)
                      )
                        ? "Đang hoạt động"
                        : "Ngoại tuyến"}
                    </p>
                  </div> */}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center mt-30 justify-center">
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
      </div>
    </>
  );
};

export default ChatContent;
