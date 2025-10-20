import { useState, useEffect } from "react";
import { X } from "lucide-react";
import ImageForm from "./common/ImageForm";
import { variantsService } from "@/services/variantService";
import VariantOptions from "./common/VariantOptions";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import Spinner from "../common/Spinner";

export default function VariantModal({ productId, editing, onClose, onSaved }) {
  const [form, setForm] = useState({
    size: "",
    color: "",
    price: "",
    cost: "",
    stock: 0,
    sku: "",
    images: [],
  });
  const [images, setImages] = useState([]);
  const isEdit = !!editing;
  const { create, update } = variantsService();

  useEffect(() => {
    if (editing) {
      setForm({
        size: editing.size || "",
        color: editing.color || "",
        price: editing.price || "",
        cost: editing.cost || "",
        stock: editing.stock || 0,
        sku: editing.sku || "",
        images: editing.images || [],
      });
      setImages(editing.images || []);
    } else {
      setForm({
        size: "",
        color: "",
        price: "",
        cost: "",
        stock: 0,
        sku: "",
        images: [],
      });
      setImages([]);
    }
  }, [editing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  // Mutation cho thêm mới
  const { mutate: createVariant, isPending: createLoading } = useMutation({
    mutationFn: create,
    onSuccess: () => {
      toast.success("Tạo biến thể thành công!");
      onSaved?.();
      onClose?.();
    },
    onError: (err) => {
      console.error(err);
      toast.error("Tạo biến thể thất bại!");
    },
  });

  // Mutation cho cập nhật
  const { mutate: updateVariant, isPending: updateLoading } = useMutation({
    mutationFn: update,
    onSuccess: () => {
      toast.success("Cập nhật biến thể thành công!");
      onSaved?.();
      onClose?.();
    },
    onError: (err) => {
      console.error(err);
      toast.error("cập nhật biến thể thất bại!");
    },
  });

  const handleCreate = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("product", productId);
    formData.append("size", form.size);

    for (let key of ["color", "price", "cost", "stock", "sku"]) {
      if (form[key] !== undefined && form[key] !== "") {
        formData.append(key, form[key]);
      }
    }

    images.forEach((f) => {
      if (f instanceof File) {
        formData.append("images", f);
      }
    });

    createVariant(formData);
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (images.length < 1) {
      toast.warning("Cần ít nhất 1 hình ảnh!");
      return;
    }
    const formData = new FormData();
    formData.append("product", productId);
    formData.append("size", form.size);

    for (let key of ["color", "price", "cost", "stock", "sku"]) {
      if (form[key] !== undefined && form[key] !== "") {
        formData.append(key, form[key]);
      }
    }

    // Giữ lại ảnh cũ
    const existingUrls = editing?.images || [];
    const keepUrls = existingUrls.filter((u) => images.includes(u));
    keepUrls.forEach((u) => formData.append("keepImages", u));

    // Ảnh mới
    images.forEach((f) => {
      if (f instanceof File) {
        formData.append("images", f);
      }
    });

    updateVariant({ id: editing._id, data: formData });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-lg max-h-150 overflow-y-scroll">
        {/* Header */}

        <div className="flex justify-between items-center text-white p-2 bg-indigo-800 border-b">
          <h3 className="text-lg font-semibold">
            {isEdit ? "Chỉnh sửa biến thể" : "Thêm biến thể mới"}
          </h3>
          <button onClick={onClose} className="hover:scale-110 transition">
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={isEdit ? handleUpdate : handleCreate}
          className="p-6 space-y-5"
        >
          {/* Size */}
          <VariantOptions form={form} handleChange={handleChange} />

          {/* Color */}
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

          {/* Giá, Giá vốn, Tồn kho */}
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
              Mã SKU (tùy chọn)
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
            <label className="block text-sm font-medium mb-2">Hình ảnh</label>
            <ImageForm images={images} setImages={setImages} maxI={1} />
          </div>
          {(createLoading || updateLoading) && <Spinner />}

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
              className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition disabled:opacity-60"
            >
              {isEdit ? "Lưu thay đổi" : "Thêm mới"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
