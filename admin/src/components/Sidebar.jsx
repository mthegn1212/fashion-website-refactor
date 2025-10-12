import { useContext } from "react";
import { assets } from "../assets/assets";
import { Link, useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FaChevronCircleLeft } from "react-icons/fa";
import { GrOverview } from "react-icons/gr";
import { FaProductHunt } from "react-icons/fa";
import { authService } from "../service/authService";
const Sidebar = ({ mobi }) => {
  const { logout } = useContext(ShopContext);
  const { logout: logoutApi } = authService();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };
  const refreshToken = localStorage.getItem("refreshToken");
  const handleLogout = async () => {
    if (refreshToken) {
      await logoutApi(refreshToken);
    }
    logout();
  };

  const getLinkClass = (path) => {
    const baseClass =
      "flex items-center p-3 text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 hover:text-white group transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg";
    const activeClass =
      "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105";

    return isActive(path) ? `${baseClass} ${activeClass}` : baseClass;
  };

  return (
    <div>
      <aside
        id="sidebar-multi-level-sidebar"
        className="  w-72 h-screen transition-transform  mt-10 sm:translate-x-0"
        aria-label="Sidebar"
      >
        <div className=" px-3   ">
          {mobi && (
            <div className="flex justify-end">
              <FaChevronCircleLeft className="w-8 h-8 cursor-pointer text-gray-300 hover:text-blue-500 hover:scale-110 transition-all duration-300 rounded-2xl" />
            </div>
          )}

          <ul className="space-y-2 font-medium text-gray-200">
            {/* overview */}
            <li>
              <Link to="/" className={getLinkClass("/")}>
                <GrOverview
                  className={`w-5 h-5 transition-all duration-300 group-hover:text-white ${
                    isActive("/") ? "text-white" : "text-gray-300"
                  }`}
                />

                <span className="ms-3">Overview</span>
              </Link>
            </li>
            {/* products */}
            <li>
              <Link to="/products" className={getLinkClass("/products")}>
                <FaProductHunt
                  className={`shrink-0 w-5 h-5 transition-all duration-300 group-hover:text-white ${
                    isActive("/products") ? "text-white" : "text-gray-300"
                  }`}
                />

                <span className="flex-1 ms-3 whitespace-nowrap">Products</span>
              </Link>
            </li>

            {/* category and brand */}
            <li>
              <Link to="/categories" className={getLinkClass("/categories")}>
                <svg
                  className={`w-5 h-5 transition-all duration-300 group-hover:text-white ${
                    isActive("/categories") ? "text-white" : "text-gray-300"
                  }`}
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  fill="currentColor"
                >
                  <path d="m260-520 220-360 220 360H260ZM700-80q-75 0-127.5-52.5T520-260q0-75 52.5-127.5T700-440q75 0 127.5 52.5T880-260q0 75-52.5 127.5T700-80Zm-580-20v-320h320v320H120Zm580-60q42 0 71-29t29-71q0-42-29-71t-71-29q-42 0-71 29t-29 71q0 42 29 71t71 29Zm-500-20h160v-160H200v160Zm202-420h156l-78-126-78 126Zm78 0ZM360-340Zm340 80Z" />
                </svg>
                <span className="ms-3">Categories/Brand</span>
              </Link>
            </li>
            {/* inbox */}
            <li>
              <Link to="/inbox" className={getLinkClass("/inbox")}>
                <svg
                  className={`shrink-0 w-5 h-5 transition-all duration-300 group-hover:text-white ${
                    isActive("/inbox") ? "text-white" : "text-gray-300"
                  }`}
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="m17.418 3.623-.018-.008a6.713 6.713 0 0 0-2.4-.569V2h1a1 1 0 1 0 0-2h-2a1 1 0 0 0-1 1v2H9.89A6.977 6.977 0 0 1 12 8v5h-2V8A5 5 0 1 0 0 8v6a1 1 0 0 0 1 1h8v4a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-4h6a1 1 0 0 0 1-1V8a5 5 0 0 0-2.582-4.377ZM6 12H4a1 1 0 0 1 0-2h2a1 1 0 0 1 0 2Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Inbox</span>
                <span className="inline-flex items-center justify-center w-3 h-3 p-3 ms-3 text-sm font-medium text-white bg-red-500 rounded-full group-hover:bg-white group-hover:text-red-500 transition-all duration-300">
                  3
                </span>
              </Link>
            </li>
            {/* management employees */}

            <li>
              <Link to="/orders" className={getLinkClass("/orders")}>
                <svg
                  className={`shrink-0 w-5 h-5 transition-all duration-300 group-hover:text-white ${
                    isActive("/orders") ? "text-white" : "text-gray-300"
                  }`}
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 18 21"
                >
                  <path d="M15 12a1 1 0 0 0 .962-.726l2-7A1 1 0 0 0 17 3H3.77L3.175.745A1 1 0 0 0 2.208 0H1a1 1 0 0 0 0 2h.438l.6 2.255v.019l2 7 .746 2.986A3 3 0 1 0 9 17a2.966 2.966 0 0 0-.184-1h2.368c-.118.32-.18.659-.184 1a3 3 0 1 0 3-3H6.78l-.5-2H15Z" />
                </svg>
                <span className="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">
                  Orders
                </span>
              </Link>
            </li>
            <li>
              <Link to={"/customers"} className={getLinkClass("/customers")}>
                <svg
                  className={`shrink-0 w-5 h-5 transition-all duration-300 group-hover:text-white ${
                    isActive("/customers") ? "text-white" : "text-gray-300"
                  }`}
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 18 20"
                >
                  <path d="M17 5.923A1 1 0 0 0 16 5h-3V4a4 4 0 1 0-8 0v1H2a1 1 0 0 0-1 .923L.086 17.846A2 2 0 0 0 2.08 20h13.84a2 2 0 0 0 1.994-2.153L17 5.923ZM7 9a1 1 0 0 1-2 0V7h2v2Zm0-5a2 2 0 1 1 4 0v1H7V4Zm6 5a1 1 0 1 1-2 0V7h2v2Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Customers</span>
              </Link>
            </li>
            <li>
              <Link
                to={"/login"}
                onClick={handleLogout}
                className="flex items-center p-3 text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-red-500 hover:to-red-600 hover:text-white group transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg"
              >
                <svg
                  className="shrink-0 w-5 h-5 transition-all duration-300 group-hover:text-white text-gray-300"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 18 16"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 8h11m0 0L8 4m4 4-4 4m4-11h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3"
                  />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Sign out</span>
              </Link>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
