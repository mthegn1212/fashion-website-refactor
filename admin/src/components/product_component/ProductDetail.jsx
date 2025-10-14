import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { productService } from "@services";
import Spinner from "../common/Spinner";

const ProductDetail = ({ product: propProduct, setShowAddModal = null }) => {
  const params = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(propProduct || null);
  const [loading, setLoading] = useState(false);

  const { getProductById } = productService();

  useEffect(() => {
    if (!propProduct && params?.id) {
      setLoading(true);
      getProductById(params.id)
        .then((data) => {
          setProduct(data);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [params, propProduct]);

  const close = () => {
    if (setShowAddModal) return setShowAddModal(false);
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <Spinner />
      </div>
    );
  }

  if (!product) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="absolute inset-0 cursor-pointer" onClick={close} />
        <div className="relative w-full max-w-4xl h-[90vh] mt-10 rounded-2xl shadow-2xl border border-gray-300 bg-white flex flex-col overflow-hidden">
          <div className="flex flex-col flex-1 overflow-y-auto hide-scrollbar p-6">
            <h2 className="text-2xl text-left">{product.name}</h2>
            <div
              onClick={close}
              className="absolute top-4 right-4 cursor-pointer"
            >
              X
            </div>
            <form className="pt-2">
              {/* Image gallery */}

              <div className="mx-auto mt-6 sm:px-6 flex gap-10">
                <div className="flex flex-col gap-5 max-w-40 ">
                  {(product.images || []).slice(0, 3).map((img, idx) => (
                    <img
                      key={idx}
                      src={img.url || img}
                      alt={product.name}
                      className="w-30 h-auto max-h-35 overflow-hidden"
                    />
                  ))}
                </div>
                <div className="flex max-w-500">
                  <img
                    src={
                      (product.images &&
                        product.images[0] &&
                        (product.images[0].url || product.images[0])) ||
                      assets.background
                    }
                    alt={product.name}
                    className="w-150 h-auto overflow-hidden"
                  />
                </div>
              </div>
              {/* products code and name */}
              <div className="p-5 ">
                <p>code: {product.barcode}</p>

                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                  {product.name}
                </h1>
              </div>

              <div className="flex flex-col lg:flex-row">
                {/* Product info */}
                <div className="mx-5 flex flex-col w-full md:w-1/2 md:border-r pr-4 md:border-gray-300">
                  {/* Description and details */}
                  <div>
                    <div className="space-y-6">
                      <p className="text-base text-gray-900">
                        {product.description}
                      </p>
                    </div>
                  </div>
                  {/* category and brand */}
                  <div className="mt-10 flex-row flex justify-around">
                    <div className="flex flex-col gap-4 w-full md:flex-row md:gap-8 justify-around">
                      <div className="flex flex-col w-full md:w-1/2">
                        <label
                          htmlFor="category"
                          className="mb-1 font-medium text-gray-700 text-lg"
                        >
                          Category
                        </label>
                        <div className="text-gray-700">
                          {product.category?.name}
                        </div>
                      </div>
                      <div className="flex flex-col w-full md:w-1/2">
                        <label
                          htmlFor="brand"
                          className="mb-1 font-medium text-gray-700 text-lg"
                        >
                          Brand
                        </label>
                        <div className="text-gray-700">
                          {product.brand?.name}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* price */}
                <div className="mt-4 w-full  md:w-1/2 pl-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label
                        className="mb-1 font-medium text-gray-700"
                        htmlFor="price-sell"
                      >
                        Price sell
                      </label>
                      <div className="text-green-700 font-bold">
                        {product.price}
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <label
                        className="mb-1 font-medium text-gray-700"
                        htmlFor="cost"
                      >
                        Cost
                      </label>
                      <div className="text-gray-700">{product.cost}</div>
                    </div>
                    <div className="flex flex-col">
                      <label
                        className="mb-1 font-medium text-gray-700"
                        htmlFor="stock"
                      >
                        Stock
                      </label>
                      <div className="text-gray-700">{product.stock}</div>
                    </div>
                    <div className="flex flex-col">
                      <label
                        className="mb-1 font-medium text-gray-700"
                        htmlFor="warranty"
                      >
                        Warranty Months
                      </label>
                      <div className="text-gray-700">
                        {product.warrantyMonths}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 col-span-1 md:col-span-2 mt-2">
                      <input
                        id="bestseller"
                        className="rounded max-w-50 border-gray-300 focus:ring-indigo-200 focus:ring-2"
                        type="checkbox"
                        checked={product.bestseller}
                        readOnly
                      />
                      <label
                        htmlFor="bestseller"
                        className="font-medium text-gray-700 select-none"
                      >
                        Bestseller
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
