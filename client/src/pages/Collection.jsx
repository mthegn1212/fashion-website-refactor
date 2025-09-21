import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import { products } from "../assets/assets";
import Title from "../component/Title";

import SortSection from "../component/filter_component/SortSection";
import FilterSection from "../component/filter_component/FilterSection";
import ProductSection from "../component/product_component/ProductSection";
import Filter from "../component/filter_component/FilterSection";
const Collection = () => {
  const { search, showSearch } = useContext(ShopContext);
  // products,
  const [showFillter, setShowFillter] = useState(true);
  const [fillterProducts, setFillterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  useEffect(() => {
    applyFillter();
  }, [category, subCategory, search, showSearch, products]);

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  const toggleType = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };

  const applyFillter = () => {
    let fillter = products;

    if (search && showSearch) {
      fillter = fillter.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      fillter = fillter.filter((product) =>
        category.includes(product.category)
      );
    }
    if (subCategory.length > 0) {
      fillter = fillter.filter((product) =>
        subCategory.includes(product.subCategory)
      );
    }
    setFillterProducts(fillter);
  };

  return (
    <div className="flex flex-col gap-1 sm:gap-5 pt-10 border-t px-5 sm:px-20">
      <Title text1={"ALL"} text2={"COLLECTION"} />
      <div className="flex flex-row gap-10 ">
        <Filter />
        <div className="flex flex-col">
          <SortSection fillterProducts={fillterProducts} />
          <ProductSection products={products} />
        </div>
      </div>
    </div>
  );
};

export default Collection;

// <div className="min-w-60">
//   <p className="my-2 text-xl flex items-center cursor-pointer gap-2">
//     FILlTERS
//     <img
//       onClick={() => setShowFillter(!showFillter)}
//       className={`h-3 sm:hidden ${showFillter ? "rotate-90" : ""}`}
//       src={assets.dropdown_icon}
//       alt=""
//     />
//   </p>

//   {/* category fillters */}
//   <div
//     className={`border border-gray-400 pl-5 py-3 mt-6 ${showFillter ? "block" : "hidden"}`}
//   >
//     <p className="mb-3 text-sm font-medium"> CATEGORIES</p>
//     <div className="flex flex-col gap-2 text-sm font-light text-gray-800">
//       <p className="gap-2 flex">
//         <input
//           className="w-3"
//           type="checkbox"
//           onChange={toggleCategory}
//           value={"Men"}
//         />
//         Men
//       </p>
//       <p className="gap-2 flex">
//         <input
//           className="w-3"
//           type="checkbox"
//           onChange={toggleCategory}
//           value={"Women"}
//         />
//         Women
//       </p>
//       <p className="gap-2 flex">
//         <input
//           className="w-3"
//           type="checkbox"
//           onChange={toggleCategory}
//           value={"Kids"}
//         />
//         kids
//       </p>
//     </div>
//   </div>
//   {/* Subcategory */}
//   <div
//     className={`border border-gray-400 pl-5 py-3 my-5 ${showFillter ? "block" : "hidden"}`}
//   >
//     <p className="mb-3 text-sm font-medium"> TYPE</p>
//     <div className="flex flex-col gap-2 text-sm font-light text-gray-800">
//       <p className="gap-2 flex">
//         <input
//           className="w-3"
//           type="checkbox"
//           onChange={toggleType}
//           value={"Topwear"}
//         />
//         Topwear
//       </p>
//       <p className="gap-2 flex">
//         <input
//           className="w-3"
//           type="checkbox"
//           onChange={toggleType}
//           value={"Bottomwear"}
//         />
//         Bottomwear
//       </p>
//       <p className="gap-2 flex">
//         <input
//           className="w-3"
//           type="checkbox"
//           onChange={toggleType}
//           value={"Winterwear"}
//         />
//         Winterwear
//       </p>
//     </div>
//   </div>
// </div>;
