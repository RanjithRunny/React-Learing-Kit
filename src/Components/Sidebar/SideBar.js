import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [openParent, setOpenParent] = useState(null);
  const [activeParent, setActiveParent] = useState(null);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    // Automatically open and highlight parent menu based on current path
    if (location.pathname.startsWith("/networking")) {
      setOpenParent("networking");
      setActiveParent("networking");
    } else if (location.pathname === "/introduction") {
      setOpenParent(null);
      setActiveParent(null);
    } else if (location.pathname === "/hooks") {
      setOpenParent(null);
      setActiveParent(null);
    } else if (location.pathname === "/hoc") {
      setOpenParent(null);
      setActiveParent(null);
    }
  }, [location.pathname]);

  const handleParentToggle = (parent) => {
    const newParent = openParent === parent ? null : parent;
    setOpenParent(newParent);
    setActiveParent(newParent);
  };
  const handleNavClick = () => {
    setOpenParent(null); // close any open parent submenu
  };
  return (
    <>
      <div className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}>
        <h5>React Learning</h5>
        <ul className="nav flex-column">
          <li className="nav-item">
            <NavLink
              to="/introduction"
              className="nav-link"
              onClick={handleNavClick}
            >
              Introduction
            </NavLink>
          </li>
          <li className="nav-item">
            <span
              className={`nav-link ${
                activeParent === "hooks" ? "parent-active" : ""
              }`}
              onClick={() => handleParentToggle("hooks")}
            >
              Hooks
            </span>
            {openParent === "hooks" && (
              <ul className="nav flex-column ms-3">
                <li className="nav-item child-nav-item">
                  <NavLink to="/hooks/hooksGuide" className="nav-link">
                    Hooks Guide
                  </NavLink>
                </li>
                <li className="nav-item child-nav-item">
                  <NavLink to="/hooks/hooksUseCase" className="nav-link">
                    Hooks Use Case
                  </NavLink>
                </li>
                <li className="nav-item child-nav-item">
                  <NavLink to="/hooks/hooksUseCallBack" className="nav-link">
                    Call/Demo/Context
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
          <li className="nav-item">
            <span
              className={`nav-link ${
                activeParent === "route" ? "parent-active" : ""
              }`}
              onClick={() => handleParentToggle("route")}
            >
              Routes
            </span>
            {openParent === "route" && (
              <ul className="nav flex-column ms-3">
                <li className="nav-item child-nav-item">
                  <NavLink to="/route/HashRoute" className="nav-link">
                    Hash Routing
                  </NavLink>
                </li>
                <li className="nav-item child-nav-item">
                  <NavLink to="/route/BrowserRoute" className="nav-link">
                    Browser Routing
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
          <li className="nav-item">
            <NavLink to="/hoc" className="nav-link" onClick={handleNavClick}>
              HOC
            </NavLink>
          </li>
          <li className="nav-item">
            <span
              className={`nav-link ${
                activeParent === "networking" ? "parent-active" : ""
              }`}
              onClick={() => handleParentToggle("networking")}
            >
              Networking
            </span>
            {openParent === "networking" && (
              <ul className="nav flex-column ms-3">
                <li className="nav-item child-nav-item">
                  <NavLink to="/networking/axios" className="nav-link">
                    Axios
                  </NavLink>
                </li>
                <li className="nav-item child-nav-item">
                  <NavLink to="/networking/fetch" className="nav-link">
                    Fetch
                  </NavLink>
                </li>
                <li className="nav-item child-nav-item">
                  <NavLink to="/networking/AxiosVsFetch" className="nav-link">
                    AxiosVsFetch
                  </NavLink>
                </li>
                <li className="nav-item child-nav-item">
                  <NavLink
                    to="/networking/AxiosInterceptorsExplanation"
                    className="nav-link"
                  >
                    Axios-Interceptors
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          <li className="nav-item">
            <span
              className={`nav-link ${
                activeParent === "redux" ? "parent-active" : ""
              }`}
              onClick={() => handleParentToggle("redux")}
            >
              Redux
            </span>
            {openParent === "redux" && (
              <ul className="nav flex-column ms-3">
                <li className="nav-item child-nav-item">
                  <NavLink to="/redux/ReduxIntro" className="nav-link ">
                    Redux
                  </NavLink>
                </li>
                <li className="nav-item child-nav-item">
                  <NavLink to="/redux/ThunkMiddleware" className="nav-link">
                    Thunk
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
      <button
        className="toggle-sidebar-btn"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? "☰" : "✖"}
      </button>
    </>
  );
};

export default Sidebar;
