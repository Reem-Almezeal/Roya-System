import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/layout.css";
import LogoutModal from "../pages/LogoutModal"; 

export default function AppLayout({ children }) {
  const [open, setOpen] = useState(false);         
  const [openLogout, setOpenLogout] = useState(false); 
  const nav = useNavigate();

  function logout() {
    sessionStorage.removeItem("roya_auth");
    nav("/login", { replace: true });
  }

  function openLogoutModal() {
    setOpen(false);          
    setOpenLogout(true);     
  }

  function closeLogoutModal() {
    setOpenLogout(false);
  }

  function confirmLogout() {
    setOpenLogout(false);
    logout();
  }

  return (
    <div className="layout" dir="rtl">
     
      <header className="topbar">
        <div className="brand">رؤيا</div>

        <div className="searchWrap">
          <input className="searchInput" placeholder="البحث" />
        </div>

        <button
          className="menuBtn"
          onClick={() => setOpen(true)}
          aria-label="open menu"
          type="button"
        >
          ☰
        </button>
      </header>

    
      <div
        className={`overlay ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
      />

    
      <aside className={`sidebar ${open ? "open" : ""}`} dir="rtl">
        <div className="sideBrand">رؤيا</div>

        <nav className="sideNav" onClick={() => setOpen(false)}>
          <NavLink
            to="/home"
            className={({ isActive }) => `sideItem ${isActive ? "active" : ""}`}
          >
            <span>الرئيسية</span>
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) => `sideItem ${isActive ? "active" : ""}`}
          >
            <span>لوحة التحكم</span>
          </NavLink>

          <NavLink
            to="/monitoring"
            className={({ isActive }) => `sideItem ${isActive ? "active" : ""}`}
          >
            <span>المراقبة والتحكم</span>
          </NavLink>

          <NavLink
            to="/reports"
            className={({ isActive }) => `sideItem ${isActive ? "active" : ""}`}
          >
            <span>التقارير</span>
          </NavLink>

          <NavLink
            to="/reports-list"
            className={({ isActive }) => `sideItem ${isActive ? "active" : ""}`}
          >
            <span>البلاغات</span>
          </NavLink>
        </nav>

     
        <button className="logoutBtn" type="button" onClick={openLogoutModal}>
          تسجيل خروج
        </button>
      </aside>

   
      <main className="content">{children}</main>

    
      <LogoutModal
        open={openLogout}
        onClose={closeLogoutModal}
        onConfirm={confirmLogout}
      />
    </div>
  );
}