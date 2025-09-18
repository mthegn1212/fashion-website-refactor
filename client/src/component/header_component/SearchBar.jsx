import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../../context/ShopContext";
import { assets } from "../../assets/assets";
import { useLocation } from "react-router-dom";
import { IoMdClose } from "react-icons/io";
import { IoSearch } from "react-icons/io5";

const SearchBar = () => {
  // const { search, setSearch, showSearch, setShowSearch } =
  //   useContext(ShopContext);
  const showSearch = true;
  const [search, setSearch] = useState("");
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // if (location.pathname.includes("collection") && showSearch) {
    //   setVisible(true);
    // } else {
    //   setVisible(false);
    // }
  }, [location, showSearch]);

  return showSearch ? (
    <div className=" text-center w-full ">
      <div className="flex flex-row items-center justify-center  bg-white   my-5 mx-3 rounded-full">
        <input
          value={search}
          onChange={(e) => {
            setVisible(true);
            setSearch(e.target.value);
          }}
          className="w-full rounded-l-full outline-none text-md px-5 py-2 "
          type="text"
          placeholder="Search"
        />
        {visible ? (
          <IoMdClose
            onClick={() => {
              setSearch("");
              setVisible(false);
            }}
            className="cursor-pointer mx-3 bg-pink-500 rounded-full"
          />
        ) : (
          <div className=" bg-pink-600 p-3  rounded-full cursor-pointer">
            <IoSearch className="w-4 h-4 text-black " />
          </div>
        )}
      </div>
    </div>
  ) : null;
};

export default SearchBar;
