import { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import { IoSearch } from "react-icons/io5";
import { FaUser } from "react-icons/fa";

import { IoMdCart } from "react-icons/io";
const Feature = () => {
  const {
    showSearch,
    setShowSearch,
    getCartCount,
    // token,
    setToken,
    setCartItems,
    navigate,
  } = useContext(ShopContext);
  const token = "sss";
  const logout = () => {
    print("hello");
  };
  return (
    <>
      <div className="flex flex-row justify-end w-full items-center gap-6 ">
        <IoSearch className="hidden" />
        {/* /account */}
        <div className="group relative text-white">
          <Link to={"/login"}>
            <FaUser className="text-2xl cursor-pointer hover:scale-110" />
          </Link>
          {token && (
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
              <div className="flex flex-col gap-2 w-36 py-3 px-5 text-gray-700 bg-slate-100 rounded">
                <p className="cursor-pointer hover:text-pink-600">My Profile</p>
                <p
                  onClick={() => navigate("/orders")}
                  className="cursor-pointer hover:text-pink-600"
                >
                  Orders
                </p>
                <p
                  onClick={logout}
                  className="cursor-pointer hover:text-pink-500"
                >
                  Logout
                </p>
              </div>
            </div>
          )}
        </div>

        {/* cart */}
        <Link to="/cart" className="relative text-white">
          <IoMdCart className="text-2xl" />

          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-orange-500 text-white aspect-square rounded-full text-[8px] ">
            {getCartCount()}
          </p>
        </Link>
      </div>
    </>
  );
};

export default Feature;
