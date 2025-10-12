import { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ShopContext } from "./context/ShopContext";
import DashboardLayout from "./pages/DashboardLayout";
import LoginPage from "./pages/LoginPage";

function App() {
  const { accessToken } = useContext(ShopContext);

  return (
    <div className="overflow-x-hidden">
      <Routes>
        <Route
          path="/login"
          element={
            accessToken ? <Navigate to="/overview" replace /> : <LoginPage />
          }
        />

        <Route
          path="/*"
          element={
            accessToken ? <DashboardLayout /> : <Navigate to="/login" replace />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
