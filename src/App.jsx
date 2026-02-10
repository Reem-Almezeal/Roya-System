import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import AppLayout from "./pages/AppLayout.jsx";
import MonitoringPage from "./pages/MonitoringPage.jsx";
import CameraPage from "./pages/CameraPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import ReportsListPage from "./pages/ReportsListPage.jsx";

function RequireAuth({ children }) {
  const ok = sessionStorage.getItem("roya_auth") === "1";
  return ok ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const ok = sessionStorage.getItem("roya_auth") === "1";

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/home"
          element={
            <RequireAuth>
              <AppLayout>
                <HomePage />
              </AppLayout>
            </RequireAuth>
          }
        />

        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <AppLayout>
                <DashboardPage />
              </AppLayout>
            </RequireAuth>
          }
        />

        {/* ✅ صفحة المراقبة */}
       <Route
  path="/monitoring"
  element={
    <RequireAuth>
      <AppLayout>
        <MonitoringPage />
      </AppLayout>
    </RequireAuth>
  }
/>


        {/* ✅ صفحة الكاميرا */}
       <Route
  path="/monitoring/camera/:id"
  element={
    <RequireAuth>
      <AppLayout>
        <CameraPage />
      </AppLayout>
    </RequireAuth>
  }
/>
<Route
  path="/reports"
  element={
     <RequireAuth>
      <AppLayout>
        <ReportsPage />
      </AppLayout>
    </RequireAuth>

    
  }
/>
<Route
  path="/reports-list"
  element={
     <RequireAuth>
      <AppLayout>
        <ReportsListPage />
      </AppLayout>
    </RequireAuth>
  }
    />



        <Route path="/" element={<Navigate to={ok ? "/home" : "/login"} replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}