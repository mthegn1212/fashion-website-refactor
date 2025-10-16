import { Trash2, Edit } from "lucide-react";

export default function VariantTable({ variants, refetch }) {
  const deleteVariant = async (id) => {
    if (!window.confirm("Xóa variant này?")) return;
    await variantsService.remove(id);
    refetch();
  };

  return (
    <div className="overflow-x-auto border rounded-lg bg-white">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Tên biến thể</th>
            <th className="p-3 text-left">Giá</th>
            <th className="p-3 text-left">Tồn kho</th>
            <th className="p-3 text-left">SKU</th>
            <th className="p-3 text-center">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {variants.map((v) => (
            <tr key={v._id} className="border-t">
              <td className="p-2">{v.name}</td>
              <td className="p-2">{v.price.toLocaleString()}₫</td>
              <td className="p-2">{v.stock}</td>
              <td className="p-2">{v.sku}</td>
              <td className="p-2 text-center">
                <button className="text-blue-500 hover:text-blue-700 mr-3">
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => deleteVariant(v._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}

          {variants.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500">
                Chưa có biến thể nào
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
