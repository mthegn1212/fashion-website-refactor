import { ShopContext } from "./context/ShopContext";
import DashboardLayout from "./pages/DashboardLayout";

import { useContext } from "react";
import LoginPage from "./pages/LoginPage";

function App() {
  const { token, setToken } = useContext(ShopContext);
  return (
    <>
      {token ? (
        <DashboardLayout />
      ) : (
        <LoginPage token={token} setToken={setToken} />
      )}
    </>
  );
}

export default App;
