import variantsService from "@/services/variantService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Trash2, Edit } from "lucide-react";
import { toast } from "react-toastify";
import Spinner from "../common/Spinner";

export default function VariantList({ product_id, onEdit }) {
  const { getByProduct, remove } = variantsService();
  const { data: variants = [] } = useQuery({
    queryKey: ["variants", product_id],
    queryFn: () => getByProduct(product_id),
  });

  const queryClient = useQueryClient();
  const { mutate: deleteVariant, isPending } = useMutation({
    mutationFn: remove,
    onSuccess: () => {
      toast.success("Deleted!");
      queryClient.invalidateQueries("variants");
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa biến thể này?")) return;
    deleteVariant.mutate(id);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {isPending && <Spinner />}
      {variants.length === 0 && (
        <div className="col-span-full text-center py-10 text-gray-500 border rounded-lg bg-white shadow-sm">
          Chưa có biến thể nào
        </div>
      )}

      {variants.map((v) => (
        <div
          key={v._id}
          className="border rounded-xl bg-white shadow-sm hover:shadow-md transition-all overflow-hidden"
        >
          {/* Ảnh */}
          <div className="relative h-auto w-full flex items-center justify-center">
            {v.images?.length > 0 ? (
              <img
                src={v.images[0]}
                alt={v.sku || "variant"}
                className="object-cover w-full h-full"
              />
            ) : (
              <span className="text-gray-400">Không có ảnh</span>
            )}

            {/* Trạng thái */}
            <span
              className={`absolute top-2 right-2 text-xs px-2 py-1 rounded-full ${
                v.isActive
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {v.isActive ? "Đang bán" : "Ngưng"}
            </span>
          </div>

          {/* Nội dung */}
          <div className="p-4 space-y-2">
            {/* Tên sản phẩm */}
            <h3 className="font-semibold text-gray-800 text-base">
              {v.product?.name || "—"}
            </h3>

            {/* Thông tin chi tiết */}
            <div className="text-sm text-gray-600 space-y-1">
              <p>
                <span className="font-medium text-gray-700">Màu:</span>{" "}
                {v.color}
              </p>
              <p>
                <span className="font-medium text-gray-700">Kích cỡ:</span>{" "}
                {v.size}
              </p>
              <p>
                <span className="font-medium text-gray-700">Giá bán:</span>{" "}
                {v.price?.toLocaleString()}₫
              </p>
              <p>
                <span className="font-medium text-gray-700">Giá vốn:</span>{" "}
                {v.cost?.toLocaleString()}₫
              </p>
              <p>
                <span className="font-medium text-gray-700">Tồn kho:</span>{" "}
                {v.stock}
              </p>
              <p>
                <span className="font-medium text-gray-700">SKU:</span>{" "}
                {v.sku || "—"}
              </p>
            </div>

            {/* Ảnh bổ sung (nếu có >1) */}
            {v.images?.length > 1 && (
              <div className="flex gap-2 mt-2">
                {v.images.slice(1).map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="variant"
                    className="w-10 h-10 rounded object-cover border"
                  />
                ))}
              </div>
            )}

            {/* Nút thao tác */}
            <div className="flex justify-end gap-3 pt-3 border-t mt-3">
              <button
                onClick={() => onEdit?.(v)}
                className="text-blue-500 hover:text-blue-700 flex items-center gap-1 text-sm"
              >
                <Edit size={16} /> Sửa
              </button>
              <button
                onClick={() => handleDelete(v._id)}
                className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm"
              >
                <Trash2 size={16} /> Xóa
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
