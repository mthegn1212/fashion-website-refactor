import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../../context/ShopContext";
import { FaCartPlus } from "react-icons/fa";
import { toast } from "react-toastify";

export default function ProductItem({ id, image, name, price }) {
  // const { currency } = useContext(ShopContext);
  return (
    <div className="group hover:border border-gray-300 hover:shadow pb-3">
      <Link
        className="text-gray-700 cursor-pointer block"
        to={`/product/${id}`}
      >
        {/* Ảnh sản phẩm */}
        <div className="overflow-hidden">
          <img
            className="hover:scale-110 transition ease-in-out duration-300"
            src={image[0]}
            alt={name}
          />
        </div>

        {/* Tên sản phẩm */}
        <p className="pt-3 px-2 text-md truncate group-hover:text-pink-700 transition-colors">
          {name}
        </p>

        {/* Giá + Giỏ hàng */}
        <div className="flex justify-between items-center mt-1 mx-2">
          <p className="text-md font-bold text-pink-900">{price}đ</p>
          <FaCartPlus
            onClick={(e) => {
              e.preventDefault();
              toast.success("add to cart");
            }}
            className="text-gray-500 text-xl hover:text-pink-600 transition-colors cursor-pointer"
          />
        </div>
      </Link>
    </div>
  );
}
