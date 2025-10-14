import { useState } from "react";
import UserFeature from "./ProductFeature";
import Paginate from "../common/Paginate";
import DeleteConfirmModal from "../common/DeleteConfirmModal";
import { productService } from "@services";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Spinner from "../common/Spinner";
import { toast } from "react-toastify";
import ProductFeature from "./ProductFeature";
import ProductTable from "./ProductTable";

export default function ProductManagement({ data = [] }) {
  const { deleteUser } = productService();
  const [currentPage, setCurrentPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const dataPerPage = 8;

  const queryClient = useQueryClient();
  const filtered = data.filter((u) =>
    (u.name || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayed = filtered.slice(
    currentPage * dataPerPage,
    (currentPage + 1) * dataPerPage
  );

  const { mutate, isLoading: isPending } = useMutation({
    mutationFn: deleteUser,
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries("data");
      }
    },
    onError: () => {
      toast.error("Xóa thất bại!");
    },
  });

  const deleteData = async (id) => {
    // keep existing behavior for safety
    toast.warning("Không thể xóa dữ liệu demo.");
    // If you want to enable deletion, uncomment below:
    // if (!window.confirm("Bạn có chắc muốn xóa user này?")) return;
    // mutate({ userId: id });
  };

  return (
    <div className=" border  border-gray-200 rounded-lg p-3 bg-white mb-20">
      {/* <DeleteConfirmModal /> */}

      <ProductFeature
        data={filtered}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {isPending && <Spinner />}
      {/* Bảng dữ liệu */}
      <ProductTable displayed={displayed} deleteData={deleteData} />

      {/* Phân trang */}
      {/* <Paginate
        filtered={filtered}
        numberPage={dataPerPage}
        setCurrentPage={setCurrentPage}
      /> */}
    </div>
  );
}
