import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "../component/product_component/ProductItem";

const RelatedProducts = ({ category, subCategory }) => {
  const { products } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      let filterProduct = products.slice();
      filterProduct = filterProduct.filter(
        (product) => product.category === category
      );
      filterProduct = filterProduct.filter(
        (product) => product.subCategory === subCategory
      );
      setRelated(filterProduct);
    }
  }, [products]);
  return (
    <div className="my-24">
      <div className="text-center py-8 text-3xl">
        <Title text1={"LATEST"} text2={"COLLECTION"} />
      </div>
      <div className="text-center py-2 text-3xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {related.map((product, index) => (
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

export default RelatedProducts;
