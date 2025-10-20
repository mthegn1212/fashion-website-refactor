import { useState, useContext, useEffect } from "react";
import { toast } from "react-toastify";
import { productService } from "@services/productService";
import ImageForm from "./common/ImageForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ShopContext } from "../../context/ShopContext";
import Spinner from "../common/Spinner";
import ProductGeneral from "./common/ProductGeneral";
import ProductCategory from "./common/ProductCategory";
import { IoMdClose } from "react-icons/io";

const EditProductForm = ({ product, onClose }) => {
  const { updateProduct } = productService();

  const [form, setForm] = useState({
    name: "",
    category: "",
    brand: "",
    shortDescription: "",
    longDescription: "",
    isFeatured: false,
    isActive: false,
    images: [],
  });
  const [images, setImages] = useState([]);

  // Prefill when product prop changes
  useEffect(() => {
    if (!product) return;
    setForm({
      name: product.name || "",
      category: product.category._id || "",
      brand: product.brand._id || "",
      isActive: product.isActive,
      shortDescription: product.shortDescription || "",
      longDescription: product.longDescription || "",
      isFeatured: product.isFeatured,
      images: product.images || [],
    });

    const initialImages = [];
    if (product.image) initialImages.push(product.image);
    setImages(initialImages);
  }, [product]);
  const queryClient = useQueryClient();

  const updateProductMutation = useMutation({
    mutationFn: ({ id, data }) => updateProduct(id, data),
    onSuccess: (res) => {
      if (res.success) {
        toast.success("Cập nhật sản phẩm thành công!");
        queryClient.invalidateQueries(["products"]);
        onClose?.();
      } else {
        toast.error(res.message);
      }
    },
    onError: (err) => toast.error(err.message),
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (images.length === 0) {
      toast.error("Phải có ít nhất 1 hình ảnh!");
      return;
    }

    const formData = new FormData();
    // append scalar fields
    for (const [k, v] of Object.entries(form)) {
      if (v === undefined || v === null) continue;
      if (typeof v === "boolean") formData.append(k, v ? "true" : "false");
      else formData.append(k, v);
    }

    // append newly uploaded files only
    const newFiles = images.filter((i) => i instanceof File);
    newFiles.forEach((f) => formData.append("images", f));

    const keepUrls = images.filter((i) => typeof i === "string");
    keepUrls.forEach((u) => formData.append("keepImages", u));

    updateProductMutation.mutate({ id: product._id, data: formData });
  };

  return (
    <>
      {/* Modal chính */}
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn">
        <div className="overflow-y-scroll max-h-150 relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b bg-gradient-to-r from-pink-500 to-pink-400 text-white">
            <h2 className="text-lg font-semibold">Cập nhật sản phẩm</h2>
            <button
              type="button"
              onClick={onClose}
              className="text-white hover:text-gray-200 transition"
            >
              <IoMdClose size={22} />
            </button>
          </div>

          {/* Body */}
          <form onSubmit={handleSubmit} className="p-5 space-y-6">
            <ProductGeneral handleChange={handleChange} form={form} />

            <div className="flex flex-col sm:flex-row gap-5 justify-between">
              <ImageForm maxI={1} images={images} setImages={setImages} />
              <ProductCategory handleChange={handleChange} form={form} />
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-pink-500 hover:bg-pink-600 text-white font-semibold shadow"
              >
                {updateProductMutation.isPending ? (
                  <Spinner size="sm" />
                ) : (
                  "Lưu thay đổi"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditProductForm;
