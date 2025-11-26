import { useContext, useEffect, useState } from "react";
import CartTotal from "../component/cart_component/CartTotal";
import { toast } from "react-toastify";
import UserCheckout from "../component/order_component/UserCheckout";
import PaymentInfo from "../component/order_component/PaymentInfo";
import { useAuth } from "../store/authStore";
import GuestCheckout from "../component/order_component/GuestCheckout";
import { useMutation } from "@tanstack/react-query";
import { orderService } from "../services/ordersService";

import useCartStore from "../store/cartStore";

import { validateOrderForm, createOrderData } from "../utils/orderHelpers";
import { ShopContext } from "../context/ShopContext";

const PlaceOrder = () => {
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const { user, accessToken } = useAuth();
  const { createOrder } = orderService();
  const [deliveryFee, setDeliveryFee] = useState(0);
  const [coupon, setCoupon] = useState(null);
  const { cartItems, clearCart, totalAmount } = useCartStore();

  const { navigate } = useContext(ShopContext);
  // Guest form data
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    addressDetail: "",
    ward: "",
    district: "",
    province: "",
    notes: "",
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || "",
        email: user.email || "",
      }));
    }
  }, [user]);

  const addOrder = useMutation({
    mutationFn: createOrder,
    onSuccess: (data) => {
      toast.success("Đặt hàng thành công!");
      clearCart();
      navigate("/orders");
    },
    onError: (error) => {
      console.error("Order error:", error);
      const errorMessage =
        error.response?.data?.message || error.message || "Đặt hàng thất bại!";
      toast.error(errorMessage);
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = validateOrderForm(formData, cartItems);
    if (!validation.isValid) {
      toast.warning(validation.message);
      return;
    }

    const orderData = createOrderData({
      user,
      formData,
      cartItems,
      totalAmount,
      paymentMethod,
      delivery_fee: deliveryFee,
      coupon: coupon,
    });

    addOrder.mutate(orderData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-5 mb-20 md:mx-auto flex flex-col sm:flex-row justify-center gap-10 md:gap-20 pt-5 sm:pt-14 min-h-[80vh] max-w-6xl "
    >
      {accessToken ? (
        <UserCheckout form={formData} setForm={setFormData} />
      ) : (
        <GuestCheckout form={formData} setForm={setFormData} />
      )}

      {/* Right side - Cart Total & Payment */}
      <div className="w-full sm:max-w-[400px]">
        <div className="mb-8 ">
          <CartTotal
            setParentCoupon={(e) => setCoupon(e)}
            setParentDelivery={(e) => setDeliveryFee(e)}
          />
        </div>
        <PaymentInfo
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
        />
        <button
          type="submit"
          disabled={addOrder.isPending || cartItems.length === 0}
          className={`w-full text-center text-white py-3 px-6 rounded-md font-medium transition-colors ${
            addOrder.isPending || cartItems.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-black hover:bg-gray-800"
          }`}
        >
          {addOrder.isPending ? "Đang xử lý..." : "ĐẶT HÀNG"}
        </button>

        {cartItems.length === 0 && (
          <p className="text-center text-red-500 text-sm mt-2">
            Giỏ hàng trống
          </p>
        )}
      </div>
    </form>
  );
};

export default PlaceOrder;
