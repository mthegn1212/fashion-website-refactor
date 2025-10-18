const ProductGeneral = ({ handleChange, form }) => {
  return (
    <>
      <div className="p-5 w-full flex flex-col gap-3">
        <h3 className="font-bold text-xl ">Thông tin sản phẩm</h3>
        {/* <div>
          <label className="font-medium" htmlFor="barcode">
            Mã sản phẩm:
          </label>
          <input
            onChange={handleChange}
            required
            className="border-0 border-b border-b-gray-400 px-2 py-1 w-1/3 mx-3 focus:outline-none focus:border-pink-500 transition-all duration-200 rounded-none"
            type="text"
            name="barcode"
            defaultValue={form.barcode}
            id=""
          />
        </div> */}
        <div className="flex flex-row ">
          <label className="font-medium" htmlFor="barcode">
            Tên sản phẩm:
          </label>
          <input
            required
            onChange={handleChange}
            className="border-0 border-b border-b-gray-400 px-2 py-1 w-2/3 mx-3  focus:outline-none focus:border-pink-500 transition-all duration-200 rounded-none"
            type="text"
            name="name"
            defaultValue={form.name}
          />
        </div>
        <div className="flex flex-row ">
          <label className="font-medium" htmlFor="barcode">
            Mô tả ngắn:
          </label>
          <input
            required
            onChange={handleChange}
            className="border-0 border-b border-b-gray-400 px-2 py-1 w-2/3 mx-3  focus:outline-none focus:border-pink-500 transition-all duration-200 rounded-none"
            type="text"
            name="shortDescription"
            defaultValue={form.shortDescription}
          />
        </div>
        {/* <!-- Description and details --> */}
        <div>
          <div className="space-y-6">
            <textarea
              placeholder="Mô tả sản phẩm chi tiết"
              className="border px-4 py-2 border-gray-300 rounded-2xl w-full focus:border-pink-500 transition outline-none"
              type="textarea"
              defaultValue={form.description}
              onChange={handleChange}
              name="longDescription"
              rows={3}
              required
            />
          </div>
        </div>
        <div className="flex items-center gap-2 m-2">
          <input
            id="isFeatured"
            className="rounded max-w-50 border-gray-300 focus:ring-indigo-200 focus:ring-2"
            type="checkbox"
            name="isFeatured"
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

export default ProductGeneral;
