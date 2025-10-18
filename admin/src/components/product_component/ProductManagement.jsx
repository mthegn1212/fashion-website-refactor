import { useState } from "react";
import Paginate from "../common/Paginate";
import { productService } from "@services/productService";
import ProductFeature from "./ProductFeature";
import ProductTable from "./ProductTable";

export default function ProductManagement({ data = [] }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const dataPerPage = 8;

  const filtered = data.filter((u) =>
    (u.name || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayed = filtered.slice(
    currentPage * dataPerPage,
    (currentPage + 1) * dataPerPage
  );

  return (
    <div className=" border  border-gray-200 rounded-lg p-3 bg-white mb-20">
      {/* <DeleteConfirmModal /> */}

      <ProductFeature
        data={filtered}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* Bảng dữ liệu */}
      <ProductTable displayed={displayed} />

      {/* Phân trang */}
      <Paginate
        filtered={filtered}
        numberPage={dataPerPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
