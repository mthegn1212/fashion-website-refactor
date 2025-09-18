import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../component/RelatedProducts";

const Product = () => {
  const { id } = useParams();
  const { products, currency, addToCart, cartItems } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = () => {
    const product = products.find((item) => item._id === id);

    if (product) {
      setProductData(product);
      setImage(product.image[0]);
    } else {
      console.log("Product not found");
      return null;
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [id]);

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-300 opacity-100">
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/*---------- product image */}
        <div className="flex flex-1 flex-col-reverse gap-3 sm:flex-row">
          <div className=" gap-2 flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[16%] w-full">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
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
          <div className="flex items-center gap-1 mt-2">
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className="pl-2">(123)</p>
          </div>
          <p className=" text-2xl mt-4">
            {currency}
            {productData.price}
          </p>
          <p className="mt-4 text-gray-700 font-medium">
            {productData.description}
          </p>
          <div className="flex flex-col gap-4 my-8">
            <p> Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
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
            {" "}
            ADD TO CART
          </button>
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original product.</p>
            <p>cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>
      {/* // preview section */}
      <div className="mt-20">
        <div className="flex">
          <b className="border px-5 py-3 text-sm">Disciption</b>
          <p className="border px-5 py-3 text-sm"> Review(123)</p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text:sm text-gray-500 ">
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat
            aperiam explicabo enim nihil eligendi! Animi iure accusantium natus,
            earum, saepe veniam totam ut maiores explicabo magni optio atque
            dolore culpa!
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat
            aperiam explicabo enim nihil eligendi! Animi iure accusantium natus,
            .
          </p>
        </div>
      </div>

      {/* ===dosplay related prodiuct */}
      <div className="flex">
        <RelatedProducts
          category={productData.category}
          subCategory={productData.subCategory}
        />
      </div>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
