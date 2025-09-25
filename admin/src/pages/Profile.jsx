import { useState } from "react";
import { User, Shield, Settings, Camera, Edit3 } from "lucide-react";
import { assets } from "../assets/assets";
import { useQuery } from "@tanstack/react-query";
import { userService } from "../service/userService";
import Spinner from "../components/Spinner";
import SecurityTab from "../components/profile/securityTab";
import ProfileTab from "../components/profile/ProfileTab";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const { GetUserInfo } = userService();
  const { data: user, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: GetUserInfo,
  });

  const tabs = [
    {
      id: "profile",
      name: "Thông tin cá nhân",
      icon: User,
      description: "Quản lý thông tin cá nhân của bạn",
    },
    {
      id: "security",
      name: "Bảo mật",
      icon: Shield,
      description: "Thiết lập bảo mật tài khoản",
    },
  ];

  return (
    <>
      {isLoading && <Spinner />}
      {user && (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Enhanced Header with Gradient Background */}
            <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl mb-8">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative p-8">
                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative">
                      <img
                        src={user.avatar || assets.profile_icon}
                        alt="Avatar"
                        className="w-24 h-24 rounded-full object-cover border-4 border-white/50 backdrop-blur-sm"
                      />
                      <button className="absolute bottom-0 right-0 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors">
                        <Camera className="w-4 h-4 text-gray-700" />
                      </button>
                    </div>
                  </div>
                  <div className="text-center sm:text-left">
                    <h1 className="text-3xl font-bold text-white mb-2">
                      {user.name || "Người dùng"}
                    </h1>
                    <p className="text-white/80 text-lg">{user.email}</p>
                    <div className="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">
                        {user.role === "admin" ? "Quản trị viên" : "Người dùng"}
                      </span>
                      <span className="px-3 py-1 bg-green-500/20 backdrop-blur-sm text-white text-sm rounded-full">
                        Đã xác thực
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Enhanced Sidebar */}
              <div className="lg:col-span-4 xl:col-span-3">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <Settings className="w-5 h-5 mr-2 text-indigo-600" />
                    Cài đặt tài khoản
                  </h3>
                  <nav className="space-y-3">
                    {tabs.map((tab) => {
                      const IconComponent = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`w-full group relative overflow-hidden rounded-xl p-4 text-left transition-all duration-300 ${
                            activeTab === tab.id
                              ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg transform scale-105"
                              : "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-indigo-50 hover:shadow-md"
                          }`}
                        >
                          <div className="flex items-center space-x-4">
                            <div
                              className={`p-2 rounded-lg transition-colors ${
                                activeTab === tab.id
                                  ? "bg-white/20"
                                  : "bg-indigo-100 group-hover:bg-indigo-200"
                              }`}
                            >
                              <IconComponent
                                className={`w-5 h-5 ${
                                  activeTab === tab.id
                                    ? "text-white"
                                    : "text-indigo-600"
                                }`}
                              />
                            </div>
                            <div>
                              <div
                                className={`font-medium ${
                                  activeTab === tab.id
                                    ? "text-white"
                                    : "text-gray-900"
                                }`}
                              >
                                {tab.name}
                              </div>
                              <div
                                className={`text-sm ${
                                  activeTab === tab.id
                                    ? "text-white/80"
                                    : "text-gray-500"
                                }`}
                              >
                                {tab.description}
                              </div>
                            </div>
                          </div>
                          {activeTab === tab.id && (
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                              <Edit3 className="w-4 h-4 text-white/80" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-8 xl:col-span-9">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
                  {/* Profile Tab */}
                  {activeTab === "profile" && user && (
                    <ProfileTab user={user} />
                  )}

                  {/* Security Tab */}
                  {activeTab === "security" && <SecurityTab />}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Profile;
