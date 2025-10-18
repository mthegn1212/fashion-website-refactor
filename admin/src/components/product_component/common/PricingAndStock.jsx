import { useContext } from "react";
import { ShopContext } from "../../../context/ShopContext";

const PricingAndStock = ({ handleChange, form }) => {
  const { currency } = useContext(ShopContext);
  return (
    <>
      {/* <!-- price --> */}
      <div className=" w-full p-6 shadow-sm ">
        <div className="font-bold text-xl mb-3">Khoảng giá</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label
              className="mb-1 font-medium text-gray-700"
              htmlFor="price-sell"
            >
              Thấp nhất ({currency})
            </label>
            <input
              id="price-sell"
              className="max-w-50 rounded-lg border border-gray-300 px-4 py-2 focus:border-green-500 transition w-full outline-none"
              type="number"
              required
              name="price"
              placeholder="1200"
              defaultValue={form.minPrice}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700" htmlFor="cost">
              Cao nhất ({currency})
            </label>
            <input
              id="cost"
              name="cost"
              className="max-w-50 rounded-lg border border-gray-300 px-4 py-2 focus:border-green-500 transition w-full outline-none"
              type="number"
              required
              placeholder="1700"
              onChange={handleChange}
              defaultValue={form.maxPrice}
            />
          </div>
          {/* <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700" htmlFor="stock">
              Số lượng trong kho
            </label>
            <input
              id="stock"
              name="stock"
              className="max-w-50 rounded-lg border border-gray-300 px-4 py-2 focus:border-green-500 transition w-full outline-none"
              type="number"
              required
              placeholder="100"
              onChange={handleChange}
            />
          </div> */}
          {/* <div className="flex flex-col">
            <label
              className="mb-1 font-medium text-gray-700"
              htmlFor="warranty"
            >
              Thời gian bảo hành (tháng)
            </label>
            <input
              id="warranty"
              className="max-w-50 rounded-lg border border-gray-300 px-4 py-2 focus:border-green-500 focus:ring-2  transition w-full outline-none"
              type="number"
              name="warrantyMonths"
              required
              placeholder="13"
              onChange={handleChange}
            />
          </div> */}
        </div>
        <div className="flex items-center gap-2 m-2">
          <input
            id="bestseller"
            className="rounded max-w-50 border-gray-300 focus:ring-indigo-200 focus:ring-2"
            type="checkbox"
            name="bestseller"
            onChange={handleChange}
          />
          <label
            htmlFor="bestseller"
            className="font-medium text-gray-700 select-none"
          >
            Sản phẩm bán chạy
          </label>
        </div>
      </div>
    </>
  );
};

export default PricingAndStock;
