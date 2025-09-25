const ProductGeneral = ({ handleChange, form }) => {
  return (
    <>
      <div className="p-5 flex flex-col gap-3">
        <h3 className="font-bold ">General infomation</h3>
        <div>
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
        </div>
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

        {/* <!-- Description and details --> */}
        <div>
          <div className="space-y-6">
            <textarea
              placeholder="Mô tả sản phẩm"
              className="border px-4 py-2 border-gray-300 rounded-2xl w-full focus:border-pink-500 transition outline-none"
              type="textarea"
              defaultValue={form.description}
              onChange={handleChange}
              name="description"
              rows={3}
              required
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductGeneral;
