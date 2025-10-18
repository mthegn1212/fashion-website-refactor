import { useParams } from "react-router-dom";

import { useState } from "react";
// import VariantModal from "./VariantModal";
import { Plus } from "lucide-react";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [showVariantModal, setShowVariantModal] = useState(false);
  const [editing, setEditing] = useState(null);

  // const { data: product } = useQuery({
  //   queryKey: ["product", id],
  //   queryFn: () => productsService.getById(id),
  // });

  // const { data: variants, refetch } = useQuery({
  //   queryKey: ["variants", id],
  //   queryFn: () => variantsService.getByProduct(id),
  // });

  console.log(slug);
  return (
    <div className="p-6">
      {/* <h1 className="text-2xl font-bold mb-4">{product?.name}</h1> */}
      {/* <p className="text-gray-600 mb-6">{product?.shortDescription}</p> */}

      {/* <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">Các biến thể (variants)</h2>
        <button
          onClick={() => {
            setEditing(null);
            setShowVariantModal(true);
          }}
          className="flex items-center gap-2 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700"
        >
          <Plus size={18} /> Thêm variant
        </button>
      </div> */}

      {/* <VariantTable variants={variants || []} refetch={refetch} /> */}

      {/* {showVariantModal && (
        <VariantModal
          productId={id}
          editing={editing}
          onClose={() => setShowVariantModal(false)}
          onSaved={refetch}
        />
      )} */}
    </div>
  );
}
