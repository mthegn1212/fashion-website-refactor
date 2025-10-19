import { useState, useEffect } from "react";
import { X } from "lucide-react";
import ImageForm from "./common/ImageForm";
import api from "@/services/api";
import VariantOptions from "./common/VariantOptions";
import { toast } from "react-toastify";

export default function VariantModal({ productId, editing, onClose, onSaved }) {
  const [form, setForm] = useState({
    sizes: [],
    color: "",
    price: "",
    cost: "",
    stock: 0,
    sku: "",
    images: [],
  });
  const [images, setImages] = useState([]);
  const isEdit = !!editing;

  // Nếu là edit, nạp dữ liệu cũ
  useEffect(() => {
    if (editing) {
      setForm({
        sizes: editing.size ? [editing.size] : editing.sizes || [],
        color: editing.color || "",
        price: editing.price || "",
        cost: editing.cost || "",
        stock: editing.stock || 0,
        sku: editing.sku || "",
        images: editing.images || [],
      });
      setImages(editing.images || []);
    }
  }, [editing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("product", productId);
      // sizes: send as comma-separated string so backend can split or accept array
      if (form.sizes && Array.isArray(form.sizes) && form.sizes.length > 0) {
        formData.append("size", form.sizes.join(","));
      }
      for (let key of ["color", "price", "cost", "stock", "sku"]) {
        if (form[key] !== undefined && form[key] !== "") {
          formData.append(key, form[key]);
        }
      }
      images.forEach((f) =>
        formData.append("images", f instanceof File ? f : f)
      );
      let res;
      if (isEdit) {
        res = await api.put(`/api/variants/${editing._id}`, formData);
      } else {
        res = await api.post("/api/variants", formData);
      }

      if (res?.data?.success) {
        onSaved?.();
        onClose?.();
      }
    } catch (err) {
      console.error(err);
      alert("Không thể lưu biến thể: " + (err.message || ""));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-lg max-h-150  overflow-y-scroll">
        {/* Header */}
        <div className="flex justify-between items-center text-white p-2 bg-indigo-800 border-b">
          <h3 className="text-lg font-semibold ">
            {isEdit ? "Chỉnh sửa biến thể" : "Thêm biến thể mới"}
          </h3>
          <button onClick={onClose} className=" hover:scale-111 transition">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Hàng 1: Kích cỡ */}

          <VariantOptions form={form} handleChange={handleChange} />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Màu sắc</label>
              <input
                name="color"
                value={form.color}
                onChange={handleChange}
                className="border rounded-lg w-full p-1 focus:ring-1 focus:ring-blue-400 outline-none"
                placeholder="VD: Đỏ, Xanh..."
              />
            </div>
          </div>

          {/* Hàng 2: Giá + Giá vốn + Tồn kho */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Giá bán (₫)
              </label>
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                className="border rounded-lg w-full p-1 focus:ring-1 focus:ring-blue-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Giá vốn (₫)
              </label>
              <input
                name="cost"
                type="number"
                value={form.cost}
                onChange={handleChange}
                className="border rounded-lg w-full p-1 focus:ring-1 focus:ring-blue-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tồn kho</label>
              <input
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                className="border rounded-lg w-full p-1 focus:ring-1 focus:ring-blue-400 outline-none"
              />
            </div>
          </div>

          {/* SKU */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Mã SKU (Có thể bõ qua)
            </label>
            <input
              name="sku"
              value={form.sku}
              onChange={handleChange}
              className="border rounded-lg w-full p-1 focus:ring-1 focus:ring-blue-400 outline-none"
              placeholder="VD: SP01-RED-M"
            />
          </div>

          {/* Ảnh */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Hình ảnh (tối đa 3)
            </label>
            <ImageForm images={images} setImages={setImages} maxI={3} />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100 transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              {isEdit ? "Lưu thay đổi" : "Thêm mới"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
