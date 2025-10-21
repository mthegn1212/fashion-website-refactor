import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../component/RelatedProducts";
import { productService } from "../services/productService";
import { useQuery } from "@tanstack/react-query";
const Product = () => {
  const { slug } = useParams();
  const { getProductBySlug } = productService();
  const { addToCart, cartItems } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");
  const [selectedVariant, setSelectedVariant] = useState(null);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", slug],
    queryFn: () => getProductBySlug(slug),
  });

  useEffect(() => {
    if (product) {
      setProductData(product);
      if (product.variants && product.variants.length > 0) {
        setSelectedVariant(product.variants[0]);
        setImage(product.variants[0].images[0]);
        setSize(product.variants[0].size || "");
      }
      console.log(product.variants[0].size);
    }
  }, [product]);

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-300 opacity-100">
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/*---------- product image */}
        <div className="flex flex-1 flex-col-reverse gap-3 sm:flex-row">
          <div className=" gap-2 flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[16%] w-full">
            {productData.allImages.map((item, index) => (
              <img
                // onClick={() => setImage(item)}
                key={index}
                className="w-[24%] sm:w-24 sm:h-24 h-auto cursor-pointer "
                src={item}
                alt=""
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img className="w-full h-auto" src={image} alt="" />
          </div>
        </div>

        {/* -------product infor */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>
          {/* Variant color select */}
          {productData.variants && productData.variants.length > 0 && (
            <>
              <div className="my-4">
                <p className="font-semibold">Chọn màu sắc:</p>
                <div className="flex gap-2 mt-2">
                  {productData.variants.map((variant, idx) => (
                    <button
                      key={idx}
                      className={`border px-4 py-2 rounded ${selectedVariant === variant ? "border-pink-600 bg-pink-50" : "bg-gray-100"}`}
                      onClick={() => {
                        setSelectedVariant(variant);
                        setImage(variant.images[0]);
                      }}
                    >
                      {variant.color || variant.name}
                    </button>
                  ))}
                </div>
              </div>
              {/* size */}
              <div className="my-4">
                <p className="font-semibold">Chọn size:</p>
                <div className="flex gap-2 mt-2">
                  {productData.variants.map((variant, idx) => (
                    <button
                      key={idx}
                      className={`border px-1 py-2 rounded ${selectedVariant === variant ? "border-pink-600 bg-pink-50" : "bg-gray-100"}`}
                      onClick={() => {
                        setSelectedVariant(variant);
                        setImage(variant.images[0]);
                        setSize(variant.size ? variant.size : "");
                      }}
                    >
                      {variant.color || variant.name}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
          {/* Giá sản phẩm */}
          <p className=" text-2xl mt-4 text-red-800">
            {selectedVariant && selectedVariant.price
              ? selectedVariant.price.formatted
              : productData.displayPrice.formatted}
          </p>
          <p className="mt-4 text-gray-700 font-medium">
            {productData.description}
          </p>
          {/* Size select */}
          <div className="flex flex-col gap-4 my-8">
            <p>Chọn size:</p>
            <div className="flex gap-2">
              {(selectedVariant && selectedVariant.sizes
                ? selectedVariant.size
                : productData.sizes || []
              ).map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 bg-gray-100 ${item === size ? "border-orange-400" : ""} `}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => addToCart(productData._id, size)}
            className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700"
          >
            ADD TO CART
          </button>
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            {product.shortDescription}
          </div>
        </div>
      </div>
      {/* // preview section */}
      <div className="mt-20">
        <div className="flex">
          <b className="border px-5 py-3 text-sm">Disciption</b>
          {/* <p className="border px-5 py-3 text-sm"> Review(123)</p> */}
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text:sm text-gray-500 ">
          {product.longDescription}
        </div>
      </div>

      {/* ===dosplay related prodiuct */}
      <div className="flex">
        {/* <RelatedProducts */}
        {/* // category={productData.category} */}
        {/* // subCategory={productData.subCategory} */}
        {/* /> */}
      </div>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
