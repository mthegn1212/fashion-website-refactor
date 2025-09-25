import { useState } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { AiOutlineMenuFold } from "react-icons/ai";
import { BsMoonStarsFill } from "react-icons/bs";
const Header = ({ currentPage, toggleSidebar }) => {
  const [search, setSearch] = useState("");
  const handleSearch = () => {
    console.log(search);
  };

  return (
    <div className="sticky top-0 z-50  bg-indigo-700   px-2 sm:px-4">
      <div className="flex items-center justify-between px-2 sm:px-5 lg:px-15 py-3 sm:py-5">
        {/* Desktop Logo */}
        <div className="flex text-gray-200 items-center space-x-4">
          <div className="flex lg:hidden items-center space-x-5">
            <button onClick={toggleSidebar} className="p-2">
              <AiOutlineMenuFold className="w-8 h-8" />
            </button>
          </div>
          <div className="inline-flex items-center gap-1 cursor-pointer">
            <img
              className=" w-15 sm:w-10 hidden lg:block border rounded-full"
              src={assets.logo}
              alt=""
            />
            <p className="text-2xl text-pink-600 font-bold">FIT ME</p>
          </div>

          <p className="lg:ml-20 text-3xl font-bold ">{currentPage}</p>
        </div>

        <div className="flex items-center justify-between ">
          <div className="flex items-center space-x-5 ml-6">
            <Link>
              <BsMoonStarsFill className="text-gray-300 w-7 h-7" />
            </Link>
            <Link to={"/profile"}>
              <CgProfile className="text-gray-300 w-7 h-7" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
