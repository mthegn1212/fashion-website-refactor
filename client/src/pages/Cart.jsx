import Title from "../component/Title";
import CartTotal from "../component/cart_component/CartTotal";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { useContext } from "react";
import CartItem from "../component/cart_component/CartItem";
import PolicySection from "../component/cart_component/PolicySection";

const Cart = () => {
  const { cartItems, currency } = useContext(ShopContext);
  // items are rendered via CartItem; summary is in CartTotal

  return (
    <>
      {/* {isLoading && <Spinner />} */}

      <div className="pt-10 pb-12 min-h-150">
        <div className="mb-10 text-center">
          <Title text1={"GIỎ "} text2={"HÀNG"} />
        </div>

        {cartItems.length > 0 ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <div className="md:w-2/3 rounded-lg">
                {cartItems.map((item, index) => (
                  <CartItem key={index} item={item} />
                ))}
              </div>
              <CartTotal />
            </div>

            <PolicySection />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-gray-500">
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="text-2xl font-semibold mb-2">Your cart is empty</h3>
            <p className="text-gray-400 mb-6">
              Add some products to get started
            </p>
            <Link
              to={"/collection"}
              className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
