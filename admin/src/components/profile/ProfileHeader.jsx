import { Camera } from "lucide-react";
import { assets } from "../../assets/assets";

const ProfileHeader = ({ profile }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600  rounded-3xl shadow-2xl mb-8">
      <div className="relative p-6 flex flex-col sm:flex-row items-center sm:items-start sm:space-x-8 text-center sm:text-left">
        {/* Avatar */}
        <div className="relative group">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20">
            <img
              src={profile?.avatar || assets.user_img}
              alt="Avatar"
              className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg transition-transform duration-300 group-hover:scale-105"
            />
            <button className="absolute bottom-1 right-1 p-2 bg-white/90 rounded-full shadow-md hover:bg-white transition">
              <Camera className="w-4 h-4 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Thông tin */}
        <div className="mt-5 sm:mt-0">
          <h1 className="text-2xl font-bold text-white mb-1 tracking-wide">
            {profile.name}
          </h1>
          <p className="text-white/90 text-base">{profile.email}</p>

          <div className="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
            <span className="px-3 py-1 bg-white/20 text-white text-sm font-medium rounded-full backdrop-blur-sm border border-white/10">
              {profile?.role === "admin" ? "Quản trị viên" : "Người dùng"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
