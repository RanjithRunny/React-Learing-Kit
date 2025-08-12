import Header from "Components/Header/Header";
import Footer from "Components/Footer/Footer";
import Sidebar from "Components/Sidebar/SideBar";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import "./styles/main.scss";
import AppRoutes from "./Routes/AppRoutes";
import { useEffect, useRef } from "react";

function App() {
  const contentRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll only content area to top
    if (contentRef.current) {
      contentRef.current.scrollTo(0, 0);
    }
  }, [location.pathname]);

  // If path is just `#/` or nothing, redirect to /introduction
  useEffect(() => {
    // Always redirect to /introduction on reload
    navigate("/introduction", { replace: true });
  }, []);

  return (
    <div className="d-flex flex-column vh-100">
      <Header />
      <div className="d-flex flex-grow-1 overflow-hidden">
        <Sidebar />
        <div className="flex-grow-1 p-4 overflow-auto" ref={contentRef}>
          <Outlet />
          <AppRoutes />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
