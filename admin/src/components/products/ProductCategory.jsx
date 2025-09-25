import React from "react";

const ProductCategory = ({ handleChange, form }) => {
  return (
    <>
      <div className="flex flex-col mx-5">
        {/* category and brand */}

        <div className="flex flex-col gap-4 w-full justify-around">
          <div className="flex flex-col w-full ">
            <label htmlFor="category" className="mb-1 font-bold text-gray-700">
              Danh mục sản phẩm
            </label>
            <select
              onChange={handleChange}
              name="category"
              id="category"
              defaultValue={form.category?._id ?? ""}
              className="max-w-60 rounded-lg border border-gray-300 px-4 py-2 focus:border-pink-400  transition w-full outline-none bg-white"
            >
              {/* {categories &&
                              categories.map((category) => {
                                return (
                                  <option
                                    key={category._id}
                                    value={category._id}
                                  >
                                    {category.name}
                                  </option>
                                );
                              })} */}
            </select>
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="brand" className="mb-1 font-bold text-gray-700 ">
              Thương hiệu
            </label>
            <select
              id="brand"
              name="brand"
              className="max-w-60 rounded-lg border border-gray-300 px-4 py-2 focus:border-pink-500  transition w-full outline-none bg-white"
              onChange={handleChange}
              defaultValue={form.brand?._id ?? ""}
            >
              {/* {brands &&
                              brands.map((brand) => {
                                return (
                                  <option key={brand._id} value={brand._id}>
                                    {brand.name}
                                  </option>
                                );
                              })} */}
            </select>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCategory;
