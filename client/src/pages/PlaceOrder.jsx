import React, { use, useContext, useEffect, useState } from "react";
import Title from "../component/Title";
import CartTotal from "../component/cart_component/CartTotal";
import { toast } from "react-toastify";
import axios from "axios";
import UserCheckout from "../component/order_component/UserCheckout";
import PaymentInfo from "../component/order_component/PaymentInfo";
import { useAuth } from "../store/authStore";
import GuestCheckout from "../component/order_component/GuestCheckout";
const PlaceOrder = () => {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const { user, accessToken } = useAuth();
  // Guest form data
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    addressDetail: "",
    note: "",
    paymentMethod: "cod",
  });

  useEffect(() => {
    if (user) {
      ((formData.fullName = user.name), (formData.email = user.email));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    formData.paymentMethod = paymentMethod;
    toast.success("Tiến hành thanh toán");

    // try {
    //   if (paymentMethod === "cod") {
    //     try {
    //       const res = await axios.post(
    //         backendUrl + "/api/orders/place",
    //         orderData,
    //         {
    //           headers: {
    //             token,
    //           },
    //         }
    //       );
    //       if (res.data.success) {
    //         setCartItems({});
    //         navigate("/orders");
    //       } else {
    //         toast.error(res.data.message);
    //       }
    //     } catch (error) {
    //       console.log(error);
    //       toast.error(error.message);
    //     }
    //   }
    //   //stripe order
    //   switch (paymentMethod) {
    //     case "stripe":
    //       const res = await axios.post(
    //         backendUrl + "/api/orders/stripe",
    //         orderData,
    //         {
    //           headers: {
    //             token,
    //           },
    //         }
    //       );
    //       if (res.data.success) {
    //         setCartItems({});
    //         navigate("/orders");
    //       } else {
    //         toast.error(res.data.message);
    //       }

    //       break;
    //     case "razorpay":
    //       break;

    //     default:
    //       // console.log("No payment method selected");
    //       break;
    //   }
    // } catch (error) {
    //   console.log(error);
    //   toast.error(error.message);
    // }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-5 md:mx-auto flex flex-col sm:flex-row justify-center gap-10 md:gap-20 pt-5 sm:pt-14 min-h-[80vh] max-w-6xl "
    >
      {accessToken ? (
        <UserCheckout form={formData} setForm={setFormData} />
      ) : (
        <GuestCheckout form={formData} setForm={setFormData} />
      )}

      {/* Right side - Cart Total & Payment */}
      <div className="w-full sm:max-w-[400px]">
        <div className="mb-8 ">
          <CartTotal />
        </div>
        <PaymentInfo
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
        />
        <button
          type="submit"
          className="w-full bg-black text-center text-white py-3 px-6 rounded-md hover:bg-gray-800 transition-colors font-medium"
        >
          PLACE ORDER
        </button>
      </div>
    </form>
  );
};

export default PlaceOrder;
