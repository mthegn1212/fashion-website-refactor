import { Routes, Route } from "react-router-dom";
import OverView from "./pages/OverView";
import Orders from "./pages/Orders";
import Profile from "./pages/ProfilePage";
import Products from "./pages/ProductPage";
import Customers from "./pages/Customers";
import Inbox from "./pages/Inbox";
import CategoryBrandManager from "./pages/CategoriesAndBrand";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ProductPage from "./pages/ProductPage";
import ProductDetail from "./components/product_component/ProductDetail";
import ProductDetail1 from "./components/product_component/ProductDetail1";
import AddProduct from "./components/products/AddProduct";

const Routers = () => {
  return (
    <>
      <Routes>
        <Route path="/overview" element={<OverView />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/products/add" element={<AddProduct />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/categories" element={<CategoryBrandManager />} />
        <Route path="/*" element={<OverView />} />
      </Routes>
    </>
  );
};

export default Routers;
