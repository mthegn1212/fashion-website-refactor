import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { showSuccess, showError } from "../utils/customToast";
import { toast } from "react-toastify";
import { assets, products } from "../assets/assets";
export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "$";
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  // const [products, setProducts] = useState([]);
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  const addToCart = async (itemId, size) => {
    if (!size) {
      showError("Please select a size!");
      return;
    }
    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    if (token) {
      try {
        const res = await axios.post(
          backendUrl + "/api/cart/add",
          {
            productId: itemId,
            size,
          },
          {
            headers: {
              token,
            },
          }
        );
        if (res.data.success) {
          setCartItems(cartData);
          showSuccess("Product added to cart!");
        }
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    } else {
      navigate("/login");
    }
  };

  const updateQuatity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;
    if (token) {
      try {
        const res = await axios.post(
          backendUrl + "/api/cart/update",
          {
            productId: itemId,
            size,
            quantity,
          },
          {
            headers: {
              token,
            },
          }
        );
        if (res.data.success) {
          setCartItems(cartData);
        } else {
          toast.error(res.data.message);
        }
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }
  };

  const getCartCount = () => {
    let count = 0;
    for (let item in cartItems) {
      for (let size in cartItems[item]) {
        try {
          if (cartItems[item][size] > 0) count += cartItems[item][size];
        } catch (error) {
          console.log(error);
        }
      }
    }
    return count;
  };
  const getCartData = async (token) => {
    try {
      const res = await axios.post(
        backendUrl + "/api/cart/get",
        {},
        {
          headers: {
            token,
          },
        }
      );
      if (res.data.success) {
        setCartItems(res.data.cartData);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const getCartAmount = () => {
    let amount = 0;
    for (let item in cartItems) {
      for (let size in cartItems[item]) {
        try {
          if (cartItems[item][size] > 0) {
            const product = products.find((product) => product._id === item);
            amount += product.price * cartItems[item][size];
          }
        } catch (error) {
          console.log(error);
        }
      }
    }
    return amount;
  };

  const getProductsData = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/product/lists");
      if (res.data.success) {
        setProducts(res.data.products);
        // console.log(res.data.products);
      } else {
        showError(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getProductsData();
  }, []);

  useEffect(() => {
    if (!token && localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
      getCartData(localStorage.getItem("token"));
    }
  }, [token]);
  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    getCartCount,
    updateQuatity,
    getCartAmount,
    navigate,
    backendUrl,
    getProductsData,
    setToken,
    token,
    setCartItems,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
