import React, { useEffect, useState } from "react";

const SortSection = ({ fillterProducts }) => {
  const [sortType, setSortType] = useState("new");
  useEffect(() => {}, [sortType]);
  const sortProduct = () => {
    let productsCopy = [...fillterProducts];
    switch (sortType) {
      case "low-high":
        setFillterProducts(productsCopy.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setFillterProducts(productsCopy.sort((a, b) => b.price - a.price));
        break;
      default:
        applyFillter();
        break;
    }
  };
  return (
    <>
      <div className="flex-1 flex justify-end">
        <div className="flex justify-between text-base sm:text-2xl mb-4 ">
          {/* product sort */}
          <select
            onChange={(e) => {
              setSortType(e.target.value);
            }}
            className="border-1 border-gray-300 text-sm px-2 p-2 rounded-2xl"
            name=""
            id=""
          >
            <option value="new">Sắp xếp: Mới nhất </option>
            <option value="old">Sắp xếp: Cũ nhất </option>
            <option value="low-high"> Giá: Thấp đén cao</option>
            <option value="high-low"> Giá: Cao đến thấp</option>
          </select>
        </div>
      </div>
    </>
  );
};

export default SortSection;
