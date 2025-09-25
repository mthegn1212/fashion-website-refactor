import { useEffect, useState } from "react";
import {
  Edit,
  Save,
  X,
  User,
  Mail,
  Phone,
  MapPin,
  Sparkles,
} from "lucide-react";
import { userService } from "../../service/userService";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const ProfileTab = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const { UpdateUser } = userService();

  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    avatar: "",
  });

  useEffect(() => {
    if (user) {
      setUserInfo({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        avatar: user.avatar || "",
      });
    }
  }, [user]);

  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: UpdateUser,
    onSuccess: (res) => {
      toast.success("update successfully!");
      setIsEditing(false);
      queryClient.invalidateQueries("user");
    },
  });

  return (
    <>
      <div className="p-8">
        {/* Header Section */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Thông tin cá nhân
              </h2>
              <p className="text-gray-600">
                Quản lý thông tin tài khoản của bạn
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing((s) => !s)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${
              isEditing
                ? "bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg hover:shadow-xl"
                : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg hover:shadow-xl"
            }`}
          >
            {isEditing ? (
              <>
                <X className="w-4 h-4" />
                <span>Hủy</span>
              </>
            ) : (
              <>
                <Edit className="w-4 h-4" />
                <span>Chỉnh sửa</span>
              </>
            )}
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            mutate({ userInfo });
          }}
          className="space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Name Field */}
            <div className="group">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                <User className="w-4 h-4 text-indigo-600" />
                <span>Họ và tên</span>
                <Sparkles className="w-3 h-3 text-yellow-500" />
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={userInfo.name}
                  onChange={(e) =>
                    setUserInfo({
                      ...userInfo,
                      name: e.target.value,
                    })
                  }
                  disabled={!isEditing}
                  className={`w-full px-4 py-4 border-2 rounded-xl transition-all duration-300 ${
                    isEditing
                      ? "border-indigo-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 bg-white"
                      : "border-gray-200 bg-gradient-to-r from-gray-50 to-indigo-50 text-gray-700"
                  } placeholder-gray-400`}
                  placeholder="Nhập họ và tên của bạn"
                />
                {isEditing && (
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            </div>

            {/* Email Field */}
            <div className="group">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                <Mail className="w-4 h-4 text-indigo-600" />
                <span>Email</span>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  Không thể thay đổi
                </span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={userInfo.email}
                  disabled
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl bg-gradient-to-r from-gray-100 to-gray-50 text-gray-600 cursor-not-allowed"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Phone Field */}
            <div className="group">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                <Phone className="w-4 h-4 text-indigo-600" />
                <span>Số điện thoại</span>
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={userInfo.phone}
                  maxLength={11}
                  onChange={(e) =>
                    setUserInfo({
                      ...userInfo,
                      phone: e.target.value,
                    })
                  }
                  disabled={!isEditing}
                  className={`w-full px-4 py-4 border-2 rounded-xl transition-all duration-300 ${
                    isEditing
                      ? "border-indigo-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 bg-white"
                      : "border-gray-200 bg-gradient-to-r from-gray-50 to-indigo-50 text-gray-700"
                  } placeholder-gray-400`}
                  placeholder="Nhập số điện thoại"
                />
                {isEditing && (
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            </div>

            {/* Address Field */}
            <div className="group lg:col-span-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <span>Địa chỉ</span>
              </label>
              <div className="relative">
                <textarea
                  value={userInfo.address}
                  onChange={(e) =>
                    setUserInfo({
                      ...userInfo,
                      address: e.target.value,
                    })
                  }
                  disabled={!isEditing}
                  rows="4"
                  className={`w-full px-4 py-4 border-2 rounded-xl transition-all duration-300 resize-none ${
                    isEditing
                      ? "border-indigo-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 bg-white"
                      : "border-gray-200 bg-gradient-to-r from-gray-50 to-indigo-50 text-gray-700"
                  } placeholder-gray-400`}
                  placeholder="Nhập địa chỉ của bạn"
                />
                {isEditing && (
                  <div className="absolute top-4 right-4">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => {
                  if (user) {
                    setUserInfo({
                      name: user.name || "",
                      email: user.email || "",
                      phone: user.phone || "",
                      address: user.address || "",
                      avatar: user.avatar || "",
                    });
                  }
                  setIsEditing(false);
                }}
                className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-300 font-medium border-2 border-gray-200 hover:border-gray-300"
              >
                Hủy thay đổi
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <div className="flex items-center space-x-2">
                  <Save className="w-4 h-4" />
                  <span>{isPending ? "Đang lưu..." : "Lưu thay đổi"}</span>
                </div>
              </button>
            </div>
          )}
        </form>
      </div>
    </>
  );
};

export default ProfileTab;
