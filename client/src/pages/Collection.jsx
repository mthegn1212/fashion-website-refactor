import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import { products } from "../assets/assets";
import Title from "../component/Title";

import SortSection from "../component/filter_component/SortSection";
import FilterSection from "../component/filter_component/FilterSection";
import ProductSection from "../component/product_component/ProductSection";
import Filter from "../component/filter_component/Filter";
import { productService } from "../services/productService";
import { useQuery } from "@tanstack/react-query";
const Collection = () => {
  const { search, showSearch } = useContext(ShopContext);
  // products,
  const [showFillter, setShowFillter] = useState(true);
  const [fillterProducts, setFillterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  const { getAllProducts } = productService();
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getAllProducts,
  });

  // Lọc sản phẩm isFeatured
  const featuredProducts = data?.filter((product) => product.isFeatured) || [];
  // Sắp xếp mới nhất
  const newestFeaturedProducts = [...featuredProducts].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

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
      <div className="flex">
        <Title text1={"ALL"} text2={"COLLECTION"} />
        <SortSection fillterProducts={fillterProducts} />
      </div>
      <div className="flex flex-row gap-10 ">
        <Filter />

        <div className="flex flex-col">
          <ProductSection products={data} />
        </div>
      </div>
    </div>
  );
};

export default Collection;
