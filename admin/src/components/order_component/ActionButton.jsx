import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { assets } from "../../assets/assets";
import { toast } from "react-toastify";
import { orderService } from "../../services/ordersService";
import DeleteConfirmModal from "../common/DeleteConfirmModal";
import OrderDetail from "./OrderDetail";

const ActionButton = ({ order = null }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const queryClient = useQueryClient();
  const { deleteOrder } = orderService();

  const { mutate: mutateDelete, isPending: isDeleting } = useMutation({
    mutationFn: deleteOrder,
    onSuccess: (res) => {
      if (res?.success) {
        queryClient.invalidateQueries(["orders"]);
        toast.success("Xóa đơn hàng thành công!");
      }
      setShowConfirm(false);
    },
    onError: () => {
      toast.error("Xóa đơn hàng thất bại!");
      setShowConfirm(false);
    },
  });

  const handleView = (e) => {
    e.preventDefault();
    setShowDetail(true);
  };

  const handleDelete = (e) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    if (order?._id) {
      mutateDelete({ id: order._id });
    }
  };

  return (
    <>
      {/* Delete Confirmation Modal */}
      {showConfirm && (
        <DeleteConfirmModal
          title="Xóa đơn hàng"
          message={`Bạn có chắc chắn muốn xóa đơn hàng #${order?._id
            ?.slice(-8)
            .toUpperCase()} không?`}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
        />
      )}

      {/* Order Detail Modal */}
      {showDetail && (
        <OrderDetail orderId={order?._id} setShowDetail={setShowDetail} />
      )}

      <div className="relative flex items-center justify-end">
        <div className="group/action relative">
          <button className="p-2 rounded-full hover:bg-gray-100 transition w-10 h-10 flex items-center justify-center">
            <img src={assets.more_vert} alt="Actions" className="w-6 h-6" />
          </button>

          <div
            id="dropdownDivider"
            className="z-20 absolute right-0 top-8 min-w-[9rem] bg-white border border-gray-200 rounded-lg shadow-lg group-hover/action:block hidden animate-fadeIn"
          >
            <ul className="py-2 text-sm text-gray-700">
              <li onClick={handleView} className="cursor-pointer">
                <span className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition rounded">
                  Xem chi tiết
                </span>
              </li>

              <li onClick={handleDelete} className="cursor-pointer">
                <span className="block px-4 py-2 hover:bg-red-50 hover:text-red-600 transition rounded">
                  Xóa đơn hàng
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default ActionButton;
