import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Collection from "./pages/Collection";
import Login from "./pages/Login";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";
import Register from "./pages/Register";
import { Routes, Route } from "react-router-dom";
import Product from "./pages/Product";
// import ProfilePage from "./pages/ProfilePage";
const token = "";
const Router = () => {
  return (
    <Routes>
      {!token && (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />}></Route>
        </>
      )}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/home" element={<Home />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/product/:slug" element={<Product />} />
      <Route path="/orders" element={<Orders />} />
      {/* <Route path="/profile" element={<ProfilePage />} /> */}
      {token && (
        <>
          <Route path="/place-order" element={<PlaceOrder />} />
          {/* <Route path="/orders" element={<Order />} /> */}
        </>
      )}
    </Routes>
  );
};

export default Router;
