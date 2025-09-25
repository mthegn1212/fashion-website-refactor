import { ShopContext } from "./context/ShopContext";
import DashboardLayout from "./pages/DashboardLayout";

import { useContext } from "react";
import LoginPage from "./pages/LoginPage";

function App() {
  const { token, setToken } = useContext(ShopContext);
  return (
    <div className="overflow-x-hidden">
      {token ? (
        <DashboardLayout />
      ) : (
        <LoginPage token={token} setToken={setToken} />
      )}
    </div>
  );
}

export default App;
