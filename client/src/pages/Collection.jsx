import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../component/Title";
import ProductItem from "../component/ProductItem";
const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFillter, setShowFillter] = useState(true);
  const [fillterProducts, setFillterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  useEffect(() => {
    applyFillter();
  }, [category, subCategory, search, showSearch, products]);

  useEffect(() => {
    sortProduct();
  }, [sortType]);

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
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* fillter option */}
      <div className="min-w-60">
        <p className="my-2 text-xl flex items-center cursor-pointer gap-2">
          FILlTERS
          <img
            onClick={() => setShowFillter(!showFillter)}
            className={`h-3 sm:hidden ${showFillter ? "rotate-90" : ""}`}
            src={assets.dropdown_icon}
            alt=""
          />
        </p>

        {/* category fillters */}
        <div
          className={`border border-gray-400 pl-5 py-3 mt-6 ${showFillter ? "block" : "hidden"}`}
        >
          <p className="mb-3 text-sm font-medium"> CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-800">
            <p className="gap-2 flex">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleCategory}
                value={"Men"}
              />
              Men
            </p>
            <p className="gap-2 flex">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleCategory}
                value={"Women"}
              />
              Women
            </p>
            <p className="gap-2 flex">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleCategory}
                value={"Kids"}
              />
              kids
            </p>
          </div>
        </div>
        {/* Subcategory */}
        <div
          className={`border border-gray-400 pl-5 py-3 my-5 ${showFillter ? "block" : "hidden"}`}
        >
          <p className="mb-3 text-sm font-medium"> TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-800">
            <p className="gap-2 flex">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleType}
                value={"Topwear"}
              />
              Topwear
            </p>
            <p className="gap-2 flex">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleType}
                value={"Bottomwear"}
              />
              Bottomwear
            </p>
            <p className="gap-2 flex">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleType}
                value={"Winterwear"}
              />
              Winterwear
            </p>
          </div>
        </div>
      </div>
      {/* {right side} */}

      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"ALL"} text2={"COLLECTION"} />
          {/* product sort */}
          <select
            onChange={(e) => {
              setSortType(e.target.value);
            }}
            className="border-2 border-gray-400 text-sm px-1"
            name=""
            id=""
          >
            <option value="relavent"> Sort by: Relavent</option>
            <option value="low-high"> Sort by: Low to High</option>
            <option value="high-low"> Sort by: High to Low</option>
          </select>
        </div>
        {/* map product */}
        <div className="grid gird-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {fillterProducts.map((product, index) => (
            <ProductItem
              key={index}
              id={product._id}
              image={product.image}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
