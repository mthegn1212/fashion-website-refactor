import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Routers from "../Routers";
import Footer from "../components/footer_component/Footer";
import { ToastContainer } from "react-toastify";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("Overview");
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  return (
    <div className="min-h-screen bg-gray-200">
      <div className="">
        {<Header currentPage={currentPage} toggleSidebar={toggleSidebar} />}
      </div>
      <ToastContainer />

      <div className="flex flex-col">
        <div className="flex">
          {/* desktop */}
          <div className="hidden lg:block bg-indigo-600  w-72 shadow-lg border-r border-gray-500 ">
            <Sidebar mobi={false} />
          </div>

          {/* mobi */}
          {sidebarOpen && (
            <div className="fixed z-50 w-64 top-0 bg-indigo-600 shadow-lg border-r  lg:hidden">
              <div onClick={() => setSidebarOpen(false)}>
                <Sidebar mobi={true} />
              </div>
            </div>
          )}
          <div className="flex flex-col w-full bg-gray-100">
            <div className="flex flex-col my-10 mx-5 md:mx-10 lg:mx-10">
              <Routers />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;
