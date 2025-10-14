import React from "react";
import ReactPaginate from "react-paginate";

const Paginate = ({ filtered, numberPage, setCurrentPage }) => {
  const handlePageClick = (event) => setCurrentPage(event.selected);

  const pageCount = Math.ceil(filtered.length / numberPage);
  return (
    <>
      <div className="flex justify-center mt-5">
        <ReactPaginate
          previousLabel={"← Trước"}
          nextLabel={"Tiếp →"}
          pageCount={pageCount}
          onPageChange={handlePageClick}
          containerClassName={"flex gap-2 text-sm"}
          activeClassName={"bg-blue-600 text-white rounded-lg px-3 py-1"}
          pageClassName={"px-3 py-1 border border-gray-300 rounded-lg"}
          previousClassName={"px-3 py-1 border border-gray-300 rounded-lg"}
          nextClassName={"px-3 py-1 border border-gray-300 rounded-lg"}
        />
      </div>
    </>
  );
};

export default Paginate;
